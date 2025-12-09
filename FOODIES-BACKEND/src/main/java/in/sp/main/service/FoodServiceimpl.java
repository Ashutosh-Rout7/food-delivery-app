package in.sp.main.service;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import in.sp.main.entity.FoodEntity;
import in.sp.main.io.FoodRequest;
import in.sp.main.io.FoodResponse;
import in.sp.main.repository.FoodRepository;

@Service
public class FoodServiceimpl implements FoodService
{
  @Autowired
  private Cloudinary cloudi;
  @Autowired
  private FoodRepository foodrepo;

  //====================================cloudinary upload(use inside addfood() method)================================
  @Override
  public String uploadfile(MultipartFile file) throws IOException {
	  Map uploadResult = cloudi.uploader().upload(file.getBytes(),
              ObjectUtils.asMap("resource_type", "auto"));
      return uploadResult.get("url").toString();  // image URL

  }
//====================================DB upload==============================================================
  @Override
  public FoodResponse addfood(FoodRequest request, MultipartFile file) throws Exception
  {
	 //convert request object into entity object
	  FoodEntity newfoodenentity =  convertToEntity(request);
	  String imageurl = uploadfile(file); 
	  newfoodenentity.setImageUrl(imageurl);  
	     newfoodenentity = foodrepo.save(newfoodenentity);
	     
	     //then convert into response object    
	return  convertToresponse(newfoodenentity);
  }
  private FoodEntity convertToEntity(FoodRequest request)
  {
	 return FoodEntity.builder()
	             .name(request.getName())
	             .description(request.getDescription())
	             .price(request.getPrice())
	             .category(request.getCategory())
	             .build();
  }
  
  private FoodResponse convertToresponse(FoodEntity entity)
  {
	return FoodResponse.builder()
	               .id(entity.getId())
	               .name(entity.getName())
	               .description(entity.getDescription())
	               .price(entity.getPrice())
	               .category(entity.getCategory())
	               .imageUrl(entity.getImageUrl())
	               .build();
	               
  }
//====================================read all foods==============================================================
  @Override
  public List<FoodResponse> readfoods() {
	 List<FoodEntity> databaseentites = foodrepo.findAll();
	 List<FoodResponse> responseList = new ArrayList<>();

	    for (FoodEntity entity : databaseentites) {
	        FoodResponse response = convertToresponse(entity);
	        responseList.add(response);
	    }
	    return responseList;
  }
//====================================read one foods==============================================================
  @Override
  public FoodResponse readonefood(String id) {
	FoodEntity onefood = foodrepo.findById(id)
			                               .orElseThrow(()->new RuntimeException("food not found  for ths id"+id));
	
	return convertToresponse(onefood);
  }
//delete food-image from cloudinary(use in anathor method)===============================================
  
  @Override
  public String deletefile(String fileid) {
	  try {
          Map result = cloudi.uploader().destroy(fileid, ObjectUtils.asMap("resource_type", "image"));
          return result.get("result").toString(); // returns "ok" if deleted successfully
      } catch (Exception e) {
          e.printStackTrace();
          throw new RuntimeException("Failed to delete file from Cloudinary: " + e.getMessage());
      }
  }
//====================================delete food details from db using delete food-image method
  @Override
  public void deletefood(String id) {
      FoodResponse response = readonefood(id);
      String imageurl = response.getImageUrl();
      
      // Extract public ID from URL (without extension)
      String publicId = imageurl.substring(imageurl.lastIndexOf("/") + 1, imageurl.lastIndexOf(".")); 
      String deleteResult = deletefile(publicId); //dlt from cloudinary
      
      if ("ok".equals(deleteResult)) {
          foodrepo.deleteById(response.getId());  //dlt from db
      } else {
          throw new RuntimeException("Failed to delete image from Cloudinary, skipping DB delete");
      }
  }

  
}

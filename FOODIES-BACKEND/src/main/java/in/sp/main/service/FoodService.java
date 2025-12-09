package in.sp.main.service;

import java.io.IOException;
import java.util.List;
import org.springframework.web.multipart.MultipartFile;
import in.sp.main.io.FoodRequest;
import in.sp.main.io.FoodResponse;

public interface FoodService 
{
  public String uploadfile(MultipartFile file) throws IOException;
  
  //add food inside database
   FoodResponse addfood(FoodRequest request,MultipartFile file) throws Exception;
  
    //read the food details
    public List<FoodResponse> readfoods();
    
    //read one food
   public FoodResponse readonefood(String id);
   
   //delete file
   String deletefile(String fileid);
   
   //delete food details
   void deletefood(String id);
}

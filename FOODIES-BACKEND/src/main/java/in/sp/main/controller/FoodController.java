package in.sp.main.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import in.sp.main.io.FoodRequest;
import in.sp.main.io.FoodResponse;
import in.sp.main.service.FoodService;

@RestController
public class FoodController 
{
	@Autowired
	private FoodService foodserv;
	//====================================upload both image and image details==============================================================	
   @PostMapping("/add-food")	
  public FoodResponse addfood(@RequestPart("food") String foodstring,@RequestPart("file") MultipartFile file) throws Exception
  {
	  ObjectMapper objectmapper = new ObjectMapper();
	  FoodRequest request =  null;
	  
	  try {
	   request = objectmapper.readValue(foodstring,FoodRequest.class);
	  } 
	  catch (JsonProcessingException e) {
		  throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Invalid json format");
	}
	 FoodResponse response = foodserv.addfood(request, file);
	 return response;
  }
 //====================================read all foods==============================================================
   @GetMapping("/get-foods")
   public List<FoodResponse> getfoods()
   {
	  return foodserv.readfoods();
   }
 //====================================read one foods==============================================================
   @GetMapping("/get-onefood/{id}")
   public FoodResponse getonefood(@PathVariable String id)
   {
	   return foodserv.readonefood(id);
   }
   //====================================delete from db==============================================================
   @PostMapping("/delete-food/{id}")
   @ResponseStatus(HttpStatus.NO_CONTENT)
   public void deletefood(@PathVariable String id)
   {
	   foodserv.deletefood(id);
   }
}

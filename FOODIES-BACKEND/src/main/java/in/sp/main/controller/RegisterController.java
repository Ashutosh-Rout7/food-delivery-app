package in.sp.main.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import in.sp.main.io.RegisterRequest;
import in.sp.main.io.RegisterResponse;
import in.sp.main.service.UserService;

@RestController
public class RegisterController
{
	@Autowired
	private UserService userserv;
	
  @PostMapping("/register")	
  public ResponseEntity<RegisterResponse> registerusers(@RequestBody RegisterRequest request)
  {
	 RegisterResponse response = userserv.registeruser(request);
	  
	  return new ResponseEntity<>(response,HttpStatus.CREATED);
  }
}

package in.sp.main.jwt;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import in.sp.main.io.LoginRequest;
import in.sp.main.io.LoginResponse;

@RestController
public class AuthController 
{
  @Autowired
  private AppUserDetailservice userdetailservice;
  
  @Autowired
  private AuthenticationManager authmanager;
  
  @Autowired
  private JwtUtil jwtutil;
  
  @PostMapping("/login")
  public ResponseEntity<?> loginkaro(@RequestBody LoginRequest request)
  {
	  authenticate(request.getEmail(),request.getPassword());
	  UserDetails userdetails = userdetailservice.loadUserByUsername(request.getEmail());
	 
	   //call the generaToken method
	   String token = jwtutil.generateToken(userdetails);
	   return ResponseEntity.ok(new LoginResponse("Login successful", token));
  }

  private void authenticate(String email, String password)
  {
	authmanager.authenticate(new UsernamePasswordAuthenticationToken(email, password));
   }
  }

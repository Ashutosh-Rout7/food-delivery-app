package in.sp.main.service;

import in.sp.main.io.RegisterRequest;
import in.sp.main.io.RegisterResponse;

public interface UserService
{
   //regisetr the user
   public RegisterResponse registeruser(RegisterRequest request);
}

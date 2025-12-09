package in.sp.main.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import in.sp.main.entity.UserEntity;
import in.sp.main.io.RegisterRequest;
import in.sp.main.io.RegisterResponse;
import in.sp.main.repository.UserRepository;

@Service
public class UserServiceimpl implements UserService
{

    private final PasswordEncoder passwordencoder;
	@Autowired
	private UserRepository userrepo;

    UserServiceimpl(PasswordEncoder passwordencoder) {
        this.passwordencoder = passwordencoder;
    }

	@Override
	public RegisterResponse registeruser(RegisterRequest request) 
	{
		//first convert userEntity then store inside db.
		UserEntity newentity = convertTouserentity(request);
		 newentity = userrepo.save(newentity);
		
		//then convert into UserResponse and return.
		 return convertToRegisterResponse(newentity);
	}
	 private UserEntity convertTouserentity(RegisterRequest request)
	 {
		return UserEntity.builder()
		           .email(request.getEmail())
		           .name(request.getName())
		           .password(passwordencoder.encode(request.getPassword()))
		           .build();
	 }
	 
	 private RegisterResponse convertToRegisterResponse(UserEntity registereduser)
	 {
		return RegisterResponse.builder()
		                 .name(registereduser.getName())
		                 .message("user successfully registred")
		                 .build();
	 }

}

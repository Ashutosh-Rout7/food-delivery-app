package in.sp.main.jwt;

import java.util.ArrayList;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import in.sp.main.entity.UserEntity;
import in.sp.main.repository.UserRepository;

@Service
public class AppUserDetailservice implements UserDetailsService
{
	@Autowired
     private UserRepository userrepo;
     
	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException 
	{
	   UserEntity existinguser =userrepo.findByEmail(username)
			                     .orElseThrow(()->new UsernameNotFoundException("user is not found"));
		return new User(existinguser.getEmail(),existinguser.getPassword(),new ArrayList<>());
	}
	
}

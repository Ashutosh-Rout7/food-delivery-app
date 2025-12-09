package in.sp.main.config;

import java.util.HashMap;
import java.util.Map;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import com.cloudinary.Cloudinary;

@Configuration
public class CloudinaryConfig
{
	@Bean
   public Cloudinary getcloudinary()
   {
		Map config = new HashMap();
		 config.put("cloud_name", "dxedbdqjf");
		 config.put("api_key", "988693138416918");
		 config.put("api_secret", "IfcfBXZsjFnvdgb8CVh6StpCwjE");
		 config.put("secure",true);
	   return new Cloudinary(config);
   }
}

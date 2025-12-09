package in.sp.main.jwt;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
@EnableWebSecurity
public class SecurityConfig 
{
	@Autowired
	private AppUserDetailservice service;
	
	@Autowired
	private JwtRequestFilter requestfilter;
	
	@Autowired
	private JwtEntrypoint entrypoint;
	
  @Bean
  public SecurityFilterChain filterchain(HttpSecurity http) throws Exception
  {
	  http.cors(cors -> cors.configurationSource(corssource()))
	      .csrf(cs->cs.disable())
	      .authorizeHttpRequests(auth->auth.requestMatchers("/add-cart").authenticated()
	    	  .requestMatchers("/login","/register","/get-onefood","/api/all","/api/status/**","/get-food","/get-foods").permitAll()
	    	  .anyRequest().authenticated())
	    .sessionManagement(session->session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
	    .addFilterBefore(requestfilter, UsernamePasswordAuthenticationFilter.class)
	    .exceptionHandling(ex -> ex.authenticationEntryPoint(entrypoint));
	  
	  return http.build();
  }
  
  @Bean
  public PasswordEncoder passwordencoder()
  {
	  return new BCryptPasswordEncoder();
  }
  //handling cors:
  @Bean
  public CorsConfigurationSource corssource()
  {
	 CorsConfiguration config = new CorsConfiguration();
	 config.setAllowedOrigins(List.of("http://localhost:5173","http://localhost:5172" ));
	 config.setAllowedMethods(List.of("GET","POST","DELETE"));
	 config.setAllowedHeaders(List.of("Authorization","Content-Type"));
	 config.setAllowCredentials(true);
	 
	 UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
	 source.registerCorsConfiguration("/**", config);
	 return source;
  }
  
  @Bean
  public AuthenticationManager authenticationmanager()
  {
	DaoAuthenticationProvider provider =new DaoAuthenticationProvider();
	  provider.setUserDetailsService(service);
	  provider.setPasswordEncoder(passwordencoder());
	  return new ProviderManager(provider);
  }
}

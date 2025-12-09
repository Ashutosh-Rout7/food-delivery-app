package in.sp.main.jwt;

import java.io.IOException;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtRequestFilter extends OncePerRequestFilter
{
	@Autowired
	private JwtUtil jwtutil;
	
	@Autowired
	private AppUserDetailservice appuserdetailserv;
	
	
	private final List<String> PUBLIC_URLS = List.of("/login","/register");

	@Override
	protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
			throws ServletException, IOException {
		
		String path = request.getServletPath();
		
		//check public urls then no need to authenticate
		if(PUBLIC_URLS.contains(path))
		{
			filterChain.doFilter(request,response);
			return;
		}	
		String jwt = null;
		String email = null;
		
		String authorizationheader = request.getHeader("Authorization");
		
		//check Authorization Header and extract token
		if(authorizationheader != null && authorizationheader.startsWith("Bearer "))
		{
			jwt = authorizationheader.substring(7).trim();
		}
		
		if(jwt != null && !jwt.isEmpty())
		{
		    try {
		        email = jwtutil.getextractemail(jwt);

		        if(email != null && SecurityContextHolder.getContext().getAuthentication() == null)
		        {
		           UserDetails userdetails =appuserdetailserv.loadUserByUsername(email);

		           if(jwtutil.validateToken(jwt, userdetails))
		           {
		               UsernamePasswordAuthenticationToken authtoken = new UsernamePasswordAuthenticationToken(userdetails,null, userdetails.getAuthorities());
		               authtoken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
		               SecurityContextHolder.getContext().setAuthentication(authtoken);
		           }
		           else {
		               System.out.println("Authentication failed");
		           }
		        }
		    } catch (Exception e) {
		        System.out.println("JWT error: " + e.getMessage());
		    }
		}
		filterChain.doFilter(request, response);
	}

}

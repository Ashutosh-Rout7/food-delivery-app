package in.sp.main.jwt;

import java.util.Date;
import java.util.HashMap;
import java.util.function.Function;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;

@Component
public class JwtUtil
{
	@Value("${jwt.secret.key}")
	private String SECRET_KEY;
	
	public String generateToken(UserDetails userdetails)
	{
		HashMap<String, Object> claims = new HashMap<>();
		return createToken(userdetails.getUsername(),claims);
	}
	public String createToken(String email, HashMap<String, Object> claims)
	{
		return Jwts.builder()
		    .setClaims(claims)
		    .setIssuedAt(new Date(System.currentTimeMillis()))
		    .setExpiration(new Date(System.currentTimeMillis() + 7000*60*60*10))
		    .setSubject(email)
		    .signWith(SignatureAlgorithm.HS256,SECRET_KEY)
		    .compact();
	}
	//extract all values from token.
	private Claims extractallclaims(String token)
	{
		return Jwts.parser()
				   .setSigningKey(SECRET_KEY)
				   .parseClaimsJws(token)
		           .getBody();
	}
	public <T> T extractclaims(String token,Function<Claims, T> claimresolver)
	{
		final Claims claims = extractallclaims(token);
		return claimresolver.apply(claims);
    }
	public String getextractemail(String token)
	{
		return extractclaims(token,Claims::getSubject);
	}
     private Date extractexpiration(String token)
     {
    	   return extractclaims(token, Claims::getExpiration);
     }
	 public Boolean istokenexpired(String token)
	 {
		 return extractexpiration(token).before(new Date());
	 } 
	  //check token is valid or not
	  public Boolean validateToken(String token,UserDetails userdetails)
	  {
		  String email = getextractemail(token);
		  return email.equals(userdetails.getUsername()) && !istokenexpired(token);
	  }
}

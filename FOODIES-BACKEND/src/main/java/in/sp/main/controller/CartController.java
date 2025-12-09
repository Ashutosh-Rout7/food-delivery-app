package in.sp.main.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import in.sp.main.entity.CartItem;
import in.sp.main.service.CartService;

@RestController
public class CartController 
{
	@Autowired
    private CartService cartserv;
	
	@PostMapping("/add-cart/{foodId}")
	public CartItem addTocart(@PathVariable String foodId,@RequestParam int foodQuantity,Authentication authentication)
	{
		String userEmail = authentication.getName(); //from jwt token
		return cartserv.addToCart(userEmail, foodId, foodQuantity);
	}
	
	@GetMapping("/get-cart")
	public List<CartItem> getmycart(Authentication authentication)
	{
		String userEmail = authentication.getName();
		return cartserv.getUserCart(userEmail);
	}
	
	@DeleteMapping("/remove-cart/{CartitemId}")
	public void removefromcart(@PathVariable String CartitemId,Authentication authentication)
	{
		String userEmail = authentication.getName();
		cartserv.removeFromCart(CartitemId, userEmail);
	}
	
	@DeleteMapping("/delete-cart")
	public void clearcart(Authentication authentication)
	{
		String userEmail = authentication.getName();
		cartserv.clearCart(userEmail);
	}
}

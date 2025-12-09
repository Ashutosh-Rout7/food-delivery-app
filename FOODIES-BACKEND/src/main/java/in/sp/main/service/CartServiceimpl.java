
package in.sp.main.service;

import java.util.List;
import javax.management.RuntimeErrorException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import in.sp.main.entity.CartItem;
import in.sp.main.entity.FoodEntity;
import in.sp.main.repository.CartRepository;
import in.sp.main.repository.FoodRepository;

@Service
public class CartServiceimpl implements CartService
{
	@Autowired
	private CartRepository cartrepo;
	
	@Autowired
	private FoodRepository foodrepo;
	
	@Override
	public CartItem addToCart(String UserEmail, String foodId, int foodQuantity)
	{
		FoodEntity foodentity = foodrepo.findById(foodId)
                                        .orElseThrow(()->new RuntimeException("Food not found")); 
		
		//check if the same food already exist or not.
		CartItem existingitem = cartrepo.findByUserEmailAndFoodId(UserEmail,foodentity.getId());
		   if(existingitem != null) {
			   existingitem.setFoodQuantity(existingitem.getFoodQuantity() + foodQuantity);
			   return cartrepo.save(existingitem);
		   }
		 //otherwise create a new cart entity
		 CartItem cart =new CartItem();
			   cart.setUserEmail(UserEmail); //from jwt token
			   cart.setFoodId(foodId);       //auto set 
			   cart.setFoodName(foodentity.getName());   //from foodEntity
			   cart.setFoodPrice(foodentity.getPrice());
			   cart.setFoodQuantity(foodQuantity);
		 return cartrepo.save(cart);
	}
	
	@Override
	public List<CartItem> getUserCart(String UserEmail) {
		return cartrepo.findByUserEmail(UserEmail);
	}

	@Override
	public void removeFromCart(String CartitemId, String UserEmail) {
		
	  CartItem cart = cartrepo.findById(CartitemId)
		        .orElseThrow(()->new RuntimeException("cart item not found"));
	  
	  if(!cart.getUserEmail().equals(UserEmail)) {
		  throw new RuntimeErrorException(null, "Unauthorized to delete this item");
	  }
	  cartrepo.delete(cart);
	}
	@Override
	public void clearCart(String UserEmail) {
		cartrepo.deleteByUserEmail(UserEmail);
	}
}

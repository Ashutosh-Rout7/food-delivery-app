package in.sp.main.service;

import java.util.List;
import in.sp.main.entity.CartItem;

public interface CartService 
{
  public CartItem addToCart(String UserEmail,String foodId,int foodQuantity);
  
  public List<CartItem> getUserCart(String UserEmail);
  
  public void removeFromCart(String CartitemId,String UserEmail);
  
  public void clearCart(String UserEmail);
}

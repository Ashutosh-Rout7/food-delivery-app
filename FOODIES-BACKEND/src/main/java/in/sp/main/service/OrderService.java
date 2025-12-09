package in.sp.main.service;

import java.util.List;
import java.util.Map;
import com.stripe.exception.StripeException;
import in.sp.main.io.OrderRequest;
import in.sp.main.io.OrderResponse;

public interface OrderService 
{
  public OrderResponse createOrderwithpayment(OrderRequest request) throws StripeException ;
  
  void verifypayment(Map<String, String> paymentData,String status);
  
  List<OrderResponse> getUserOrders();
  
  //remove order when order is failed.(perticular userId)
   void remveOrder(String orderId);
   
   //retrieve all orders(for admin panel)
   List<OrderResponse> getordersofAllusers();
   
   //update the status.
    void updateOrderstatus(String orderId,String status);
}

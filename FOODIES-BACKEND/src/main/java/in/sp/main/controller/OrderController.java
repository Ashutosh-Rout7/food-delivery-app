package in.sp.main.controller;

import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.stripe.exception.StripeException;
import in.sp.main.io.OrderRequest;
import in.sp.main.io.OrderResponse;
import in.sp.main.service.OrderService;

@RestController
@RequestMapping("/api")
public class OrderController
{
   @Autowired
   private OrderService orderserv;
    
   @PostMapping("/orders")
   private OrderResponse createOrderwithPayment(@RequestBody OrderRequest request)  throws StripeException 
   {
       OrderResponse response = orderserv.createOrderwithpayment(request);
       return response;
   }
   
   @PostMapping("/verify")
   public void verifyPayment(@RequestBody Map<String, String> paymentData)
   {
	   orderserv.verifypayment(paymentData, "paid");
   }
   
   @GetMapping
   public List<OrderResponse> getorders()
   {
	   return orderserv.getUserOrders();
   }
   
   @DeleteMapping("/dlt-order/{orderId}")
   public void deleteOrder(@PathVariable String orderId) {
	   orderserv.remveOrder(orderId);
   }
   //for admin panel
   @GetMapping("/all")
   public List<OrderResponse> getordersofallusers(){
	   return orderserv.getordersofAllusers();
   }
   //for admin panel
   @PostMapping("/status/{orderId}")
   public void updateOrderSts(@PathVariable String orderId,@RequestParam String status){
	   orderserv.updateOrderstatus(orderId, status);
   }
    
}

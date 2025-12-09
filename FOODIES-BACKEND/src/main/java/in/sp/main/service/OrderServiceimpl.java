package in.sp.main.service;

import com.stripe.Stripe;
import com.stripe.exception.StripeException;
import com.stripe.model.PaymentIntent;
import com.stripe.param.PaymentIntentCreateParams;
import in.sp.main.entity.OrderEntity;
import in.sp.main.io.OrderRequest;
import in.sp.main.io.OrderResponse;
import in.sp.main.repository.CartRepository;
import in.sp.main.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class OrderServiceimpl implements OrderService {

    @Autowired
    private OrderRepository orderrepo;

    @Autowired
    private CartRepository cartrepo;

    @Value("${Stripe_Secret}")
    private String STRIPE_SECRET;

    @Override
    public OrderResponse createOrderwithpayment(OrderRequest request) throws StripeException {
        // Save the order first
        OrderEntity neworder = convertToentity(request);
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String loggedInUser = authentication.getName();
        neworder.setUserId(loggedInUser);
        neworder.setPaymentstatus("pending");
        neworder = orderrepo.save(neworder);

        // Initialize Stripe
        Stripe.apiKey = STRIPE_SECRET;

        PaymentIntentCreateParams params = PaymentIntentCreateParams.builder()
        	    .setAmount((long) (neworder.getAmount() * 100))
        	    .setCurrency("inr")
        	    .setAutomaticPaymentMethods(
        	        PaymentIntentCreateParams.AutomaticPaymentMethods.builder()
        	            .setEnabled(true)
        	            .build()
        	    )
        	    .build();

        	PaymentIntent intent = PaymentIntent.create(params);

        // ✅ Save Stripe info
        neworder.setClientSecret(intent.getId()); // can rename later
        orderrepo.save(neworder);

        // ✅ Return response including client_secret
        OrderResponse response = convertToResponse(neworder);
        response.setClientSecret(intent.getClientSecret()); // Send client secret to frontend
        return response;
    }

    @Override
    public void verifypayment(Map<String, String> paymentData, String status) {
        String paymentIntentId = paymentData.get("payment_intent_id");
        OrderEntity existingorder = orderrepo.findByclientSecret(paymentIntentId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        existingorder.setPaymentstatus(status);
        existingorder.setRazorpayPaymentId(paymentIntentId);
        orderrepo.save(existingorder);

        if ("succeeded".equalsIgnoreCase(status)) {
            cartrepo.deleteById(existingorder.getUserId()); //dlt from cart
        }
    }

    @Override
    public List<OrderResponse> getUserOrders() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String loggedinuser = authentication.getName();
        List<OrderEntity> list = orderrepo.findByuserId(loggedinuser);
        return list.stream().map(this::convertToResponse).collect(Collectors.toList());
    }

    @Override
    public void remveOrder(String orderId) {
        orderrepo.deleteById(orderId);
    }

    @Override
    public List<OrderResponse> getordersofAllusers() {
        List<OrderEntity> list = orderrepo.findAll();
        return list.stream().map(this::convertToResponse).collect(Collectors.toList());
    }

    @Override
    public void updateOrderstatus(String orderId, String status) {
        OrderEntity entity = orderrepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("order not found"));
        entity.setOrderStatus(status);
        orderrepo.save(entity);
    }

    private OrderResponse convertToResponse(OrderEntity neworder) {
        return OrderResponse.builder()
                .id(neworder.getId())
                .userId(neworder.getUserId())
                .userAddress(neworder.getUserAddress())
                .phoneNumber(neworder.getPhoneNumber())
                .email(neworder.getEmail())
                .amount(neworder.getAmount())
                .paymentstatus(neworder.getPaymentstatus())
                .clientSecret(neworder.getClientSecret())
                .orderStatus(neworder.getOrderStatus())
                .orderItems(neworder.getOrderItems())
                .build();
    }

    private OrderEntity convertToentity(OrderRequest request) {
        return OrderEntity.builder()
                .userAddress(request.getUserAddress())
                .amount(request.getAmount())
                .orderItems(request.getOrderItem())
                .email(request.getEmail())
                .phoneNumber(request.getPhoneNumber())
                .orderStatus(request.getOrderStatus())
                .build();
    }
}

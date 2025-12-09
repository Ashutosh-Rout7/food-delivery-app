package in.sp.main.io;

import java.util.List;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class OrderResponse 
{
	private String id;
	private String userId; //email
	private String userAddress;
	private String phoneNumber;
	private String email;
	private double amount;
	private String paymentstatus;
	private String clientSecret;
	private String orderStatus;
	private List<OrderItem> orderItems; 
}

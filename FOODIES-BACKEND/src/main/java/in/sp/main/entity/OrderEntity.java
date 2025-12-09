package in.sp.main.entity;

import java.util.List;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import in.sp.main.io.OrderItem;
import lombok.*;

@Builder
@Data
@AllArgsConstructor
@NoArgsConstructor
@Setter
@Getter
@Document(collection = "orders")
public class OrderEntity
{
	@Id
	private String id;
	private String userId;  //email
	private String userAddress;
	private String phoneNumber;
	private String email;
	private List<OrderItem> orderItems;
	private double amount;
	private String paymentstatus;
	private String clientSecret;
	private String razorpaySignature;
	private String razorpayPaymentId;
	private String orderStatus;
}

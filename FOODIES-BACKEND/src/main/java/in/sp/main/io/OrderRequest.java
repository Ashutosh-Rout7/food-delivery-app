package in.sp.main.io;

import java.util.List;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class OrderRequest 
{
  private List<OrderItem> orderItem;
  private String userAddress;
  private double amount;
  private String email;
  private String phoneNumber;
  private String orderStatus;
}

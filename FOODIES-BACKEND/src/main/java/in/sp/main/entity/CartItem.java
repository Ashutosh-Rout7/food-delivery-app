package in.sp.main.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.*;

@AllArgsConstructor
@Setter
@Getter
@NoArgsConstructor
@Builder
@Document(collection = "cart_db")
public class CartItem
{
  @Id
  private String foodId;
  private String userEmail; //extracted from jwt token
  private String foodName;
  private double foodPrice;
  private int foodQuantity;
}

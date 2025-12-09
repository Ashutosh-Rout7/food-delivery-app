package in.sp.main.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.*;

@AllArgsConstructor
@NoArgsConstructor
@Setter
@Getter
@Data
@Builder
@Document(collection = "foods")
public class FoodEntity
{
  //for storing data inside database
	@Id
	private String id;
	private String name;
	private String description;
	private double price;
	private String category;
	private String imageUrl;
}
//foods
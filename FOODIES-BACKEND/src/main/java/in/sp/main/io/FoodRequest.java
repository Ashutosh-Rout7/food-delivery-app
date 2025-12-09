package in.sp.main.io;

import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class FoodRequest 
{
  //store all details of food
	private String name;
	private String description;
	private double price;
	private String category;
}

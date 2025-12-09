package in.sp.main.repository;

import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import in.sp.main.entity.CartItem;

@Repository
public interface CartRepository extends MongoRepository<CartItem, String>
{
     List<CartItem> findByUserEmail(String UserEmail);
     
     void deleteByUserEmail(String UserEmail);
     
     CartItem findByUserEmailAndFoodId(String userEmail, String foodId);
}

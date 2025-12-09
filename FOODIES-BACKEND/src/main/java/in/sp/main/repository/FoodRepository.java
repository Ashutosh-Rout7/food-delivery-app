package in.sp.main.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import in.sp.main.entity.FoodEntity;

@Repository
public interface FoodRepository extends MongoRepository<FoodEntity, String>
{
  
}

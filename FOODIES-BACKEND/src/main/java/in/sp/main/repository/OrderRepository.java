package in.sp.main.repository;

import java.util.List;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import in.sp.main.entity.OrderEntity;

@Repository
public interface OrderRepository extends MongoRepository<OrderEntity, String>
{
    List<OrderEntity> findByuserId(String userId);
    Optional<OrderEntity> findByclientSecret(String clientSecret);
}

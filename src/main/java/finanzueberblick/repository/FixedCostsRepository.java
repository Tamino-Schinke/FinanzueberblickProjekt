package finanzueberblick.repository;


import finanzueberblick.model.entity.FixedCostsEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FixedCostsRepository extends JpaRepository<FixedCostsEntity, Long> {
}
package finanzueberblick.service;

import finanzueberblick.mapper.IFixedCostsMap;
import finanzueberblick.model.dto.FixedCostsDTO;
import finanzueberblick.model.entity.CategoryEntity;
import finanzueberblick.model.entity.FixedCostsEntity;
import finanzueberblick.repository.CategoryRepository;
import finanzueberblick.repository.FixedCostsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class FixedCostsService {
    FixedCostsEntity fixedCostsEntity;
    @Autowired
    private IFixedCostsMap fixedCostsMap;
    @Autowired
    private FixedCostsRepository fixedCostsRepo;
    @Autowired
    private CategoryRepository categoryRepo;
    private Optional<CategoryEntity> existingCategory;
    private CategoryEntity category;
public List<FixedCostsDTO> savingNewFixedCosts(List<FixedCostsDTO> allInputFixedCosts)
{
    List<FixedCostsEntity> fixedCostsEntityList = fixedCostsMap.toEntityList(allInputFixedCosts);
    for (FixedCostsEntity fixedCostsEntity : fixedCostsEntityList){
        existingCategory = categoryRepo.findByCategory(fixedCostsEntity.getCategory());
        if(existingCategory.isEmpty()) {
            category = CategoryEntity.builder()
                    .category(fixedCostsEntity.getCategory()).build();
            saveNewCategory(category);
        }
    }
   fixedCostsRepo.saveAll(fixedCostsEntityList);
   return fixedCostsMap.toDTOList(fixedCostsEntityList);
}
public void saveNewCategory(CategoryEntity category) {

    categoryRepo.save(category);
}
public FixedCostsDTO getFixedCostsById(Long id)
{
   fixedCostsEntity = fixedCostsRepo.findById(id).orElseThrow(RuntimeException::new);
   return fixedCostsMap.toDTO(fixedCostsEntity);
}

}

package finanzueberblick.controller;

import finanzueberblick.model.dto.CategoryDTO;
import finanzueberblick.model.dto.FixedCostsDTO;
import finanzueberblick.repository.CategoryRepository;
import finanzueberblick.service.CategoryService;
import finanzueberblick.service.FixedCostsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/user")
public class FinancialDataController {
    @Autowired
    FixedCostsService fixedCostsService;
    @Autowired
    CategoryService categoryService;
    @Autowired
    private CategoryRepository categoryRepository;
    @PostMapping("/post_fixedCosts_with_first_Category")
    public List<FixedCostsDTO> savingGoal(@RequestBody List<FixedCostsDTO> fixedCostsDTOList)
    {
   return fixedCostsService.savingNewFixedCosts(fixedCostsDTOList);
    }
    @GetMapping("getFixedCosts/{id}")
    public FixedCostsDTO getSavingGoalById(@PathVariable Long id)
    {
    return fixedCostsService.getFixedCostsById(id);
    }
    @PostMapping("/postCategorys")
    public List<CategoryDTO> savingCategorys(@RequestBody List<CategoryDTO> categoryDTOList){
        return categoryService.savingNewCategorys(categoryDTOList);
    }
    @DeleteMapping("/{id}")
    public void deleteCategory(@PathVariable Long id){
        categoryRepository.deleteById(id);
    }
    @GetMapping("getCategorys")
    public List<CategoryDTO> getAllCategorys(){
        return categoryService.getAll();
    }

}


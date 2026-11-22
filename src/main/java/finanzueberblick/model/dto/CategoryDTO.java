package finanzueberblick.model.dto;
import lombok.*;

@Builder
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CategoryDTO {
    private String category;
    private double priceLimit;
    private double spentSoFar;
   public CategoryDTO(String category)
    {
        this.category = category;
    }
}

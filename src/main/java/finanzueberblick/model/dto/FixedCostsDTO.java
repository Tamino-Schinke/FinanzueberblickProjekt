package finanzueberblick.model.dto;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.time.YearMonth;

@Builder
@Getter
@Setter
@AllArgsConstructor
public class FixedCostsDTO {
    private boolean alreadyPaid;
    @NotNull
    private String category;
    private LocalDateTime dateOfRegestration;
    private YearMonth dateOfPaid;
    private String intendedUse;

}
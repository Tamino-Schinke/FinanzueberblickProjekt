package finanzueberblick.model.dto;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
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
    @NotNull
    private BigDecimal amount;
    private LocalDateTime dateOfRegestration;
    private YearMonth dateOfPaid;
    private String intendedUse;

}
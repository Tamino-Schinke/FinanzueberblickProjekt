package finanzueberblick.model.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.YearMonth;

@Entity
@Builder
@Getter
@AllArgsConstructor(access = AccessLevel.PRIVATE)
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class FixedCostsEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private boolean alreadyPaid;
    @NotNull
    private String category;
    @NotNull
    private BigDecimal amount;
    @Column(nullable = false, updatable = false)
    @CreationTimestamp
    private LocalDateTime dateOfRegestration;
    @Column(nullable=false)
    private YearMonth dateOfPaid;
    private String intendedUse;
}

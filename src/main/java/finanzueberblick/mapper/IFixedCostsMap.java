package finanzueberblick.mapper;

import finanzueberblick.model.dto.FixedCostsDTO;
import finanzueberblick.model.entity.FixedCostsEntity;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface IFixedCostsMap {
    FixedCostsEntity toEntity (FixedCostsDTO fixedCostsDTO);
    List<FixedCostsEntity> toEntityList(List<FixedCostsDTO> fixedCostsDTOList);
    FixedCostsDTO toDTO (FixedCostsEntity fixedCostsEntity);
    List<FixedCostsDTO> toDTOList(List<FixedCostsEntity> fixedCostsEntityList);
}

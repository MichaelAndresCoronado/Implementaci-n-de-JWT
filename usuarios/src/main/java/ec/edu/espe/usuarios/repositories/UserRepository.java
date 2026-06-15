package ec.edu.espe.usuarios.repositories;

import ec.edu.espe.usuarios.models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.UUID;

public interface UserRepository extends JpaRepository<User, UUID> {

    Boolean existsByUsername(String username);
    List<User> findByUsername(String username);

    @Query(value="SELECT * FROM users WHERE LOWER(username) LIKE  LOWER(CONCAT('%', username,'%'))", nativeQuery = true)
    List<User> findUsersByRoleName(String roleName);


}
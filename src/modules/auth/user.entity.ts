//tarif model db ba typeOrm
import { Entity, PrimaryGeneratedColumn, Column, Index } from "typeorm";

@Entity('users')
export class User {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Index({ unique: true })
  @Column({ unique: true })
  username!: string;

  @Index({ unique: true })
  @Column({ unique: true })
  email!: string;

  @Column({ select: false, length: 200 })
  password!: string;
}

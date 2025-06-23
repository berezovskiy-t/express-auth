import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from 'typeorm';

import { RefreshToken } from './Token';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, nullable: false })
  email: string;

  @Column({ nullable: false })
  firstName: string;

  @Column({ nullable: false })
  lastName: string;

  @Column({ nullable: false })
  password: string;

  @Column({ default: false })
  isActivated: boolean;

  @Column()
  activationLink: string;

  @OneToOne(() => RefreshToken, (rt) => rt.user, { cascade: true })
  refreshToken?: RefreshToken;
}

import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, Index } from 'typeorm';
import { Customer } from '../../customers/entities/customer.entity';

@Entity('addresses') // 👈 table name
export class Address {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    houseName: string;

    @Column()
    landmark: string;

    @Column()
    postOffice: string;

    @Column()
    @Index()
    pinCode: string;


    @ManyToOne(() => Customer, (customer) => customer.addresses, { onDelete: 'CASCADE' })
    customer: Customer;
}

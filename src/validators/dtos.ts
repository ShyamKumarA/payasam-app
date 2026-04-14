import {
  IsString, IsNotEmpty, IsEnum, IsOptional,
  IsNumber, IsPositive, IsArray, ArrayNotEmpty,
  IsIn, Min, IsInt,
} from "class-validator";
import { QuantityType } from "../entities/Order";
import { PaymentMethod } from "../entities/Payment";

export class LoginDto {
  @IsString() @IsNotEmpty() phone!: string;
  @IsString() @IsNotEmpty() password!: string;
}

export class CreateAreaDto {
  @IsString() @IsNotEmpty() name!: string;
}

export class CreateUserDto {
  @IsString() @IsNotEmpty() name!: string;
  @IsString() @IsNotEmpty() phone!: string;
  @IsString() @IsNotEmpty() password!: string;
  @IsOptional() @IsInt() @IsPositive() area_id?: number;
}

export class CreateOrderDto {
  @IsInt() @IsPositive() sl_no!: number;
  @IsString() @IsNotEmpty() customer_name!: string;
  @IsString() @IsNotEmpty() phone!: string;
  @IsString() @IsNotEmpty() house_number!: string;
  @IsInt() @IsPositive() area_id!: number;
  @IsOptional() @IsString() leaf_no?: string;
  @IsEnum(QuantityType) quantity!: QuantityType;
  @IsNumber() @IsPositive() total_amount!: number;
  @IsOptional() @IsNumber() @Min(0) advance_paid?: number;
  @IsOptional() @IsString() remarks?: string;
}

export class BulkCreateOrderDto {
  @IsArray() @ArrayNotEmpty() orders!: CreateOrderDto[];
}

export class AssignOrdersDto {
  @IsArray() @ArrayNotEmpty() @IsInt({ each: true }) order_ids!: number[];
  @IsInt() @IsPositive() user_id!: number;
}

export class UpdateDeliveryStatusDto {
  @IsIn(["DELIVERED", "FAILED"]) status!: "DELIVERED" | "FAILED";
  @IsOptional() @IsString() reason?: string;
}

export class CollectPaymentDto {
  @IsInt() @IsPositive() order_id!: number;
  @IsNumber() @IsPositive() amount!: number;
  @IsEnum(PaymentMethod) method!: PaymentMethod;
}

export class OrderQueryDto {
  @IsOptional() @IsString() area_id?: string;
  @IsOptional() @IsString() delivery_status?: string;
  @IsOptional() @IsString() payment_status?: string;
  @IsOptional() @IsString() assigned_to?: string;
  @IsOptional() @IsString() page?: string;
  @IsOptional() @IsString() limit?: string;
}

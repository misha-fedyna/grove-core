import { Type as NestType, applyDecorators } from '@nestjs/common';
import { ApiPropertyOptions, ApiProperty as SwaggerApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
	ArrayNotEmpty,
	IsArray,
	IsBoolean,
	IsDate,
	IsEnum,
	IsInt,
	IsNotIn,
	IsNotEmpty,
	IsNumber,
	IsObject,
	IsOptional,
	IsString,
	Matches,
	Max,
	MaxLength,
	Min,
	MinLength,
	ValidateNested,
} from 'class-validator';

export enum ApiPropertyValidationRule {
	NumericOneLeadingDigit = 'NumericOneLeadingDigit',
	Percentage = 'Percentage',
	Smallint = 'Smallint',
	Number = 'Number',
	Age = 'Age',
}

export interface PropertyValidationRules {
	max?: number;
	min?: number;
}

export const validationRules: Record<ApiPropertyValidationRule, PropertyValidationRules> = {
	[ApiPropertyValidationRule.Percentage]: {
		max: 1,
		min: 0,
	},
	[ApiPropertyValidationRule.Smallint]: {
		max: 32766,
		min: -32767,
	},
	[ApiPropertyValidationRule.Number]: {
		max: 2147483646,
		min: -2147483647,
	},
	[ApiPropertyValidationRule.NumericOneLeadingDigit]: {
		max: 9.9999,
		min: 0,
	},
	[ApiPropertyValidationRule.Age]: {
		max: 120,
		min: 1,
	},
};

export const ApiProperty = (
	options: ApiPropertyOptions & {
		validationRule?: ApiPropertyValidationRule;
		isObject?: boolean;
		isEmpty?: boolean;
		isInt?: boolean;
		max?: number;
		min?: number;
		pattern?: RegExp;
	} & Pick<Required<ApiPropertyOptions>, 'type'>,
) => {
	const propertyValidationRule = options.validationRule && validationRules[options.validationRule];

	const isPrimitiveType = [String, Number, Boolean, Date].some(t => t === options.type);
	const isClassType = !isPrimitiveType && !options.enum && options.type !== Object;

	const decorators = [
		Type(() => options.type as NestType),
		options.required !== false
			? IsNotIn(options.nullable ? [undefined] : [null, undefined], { each: options.isArray })
			: IsOptional({ each: options.isArray }),
		options.type === Number
			? [options.isInt ? IsInt({ each: options.isArray }) : IsNumber(undefined, { each: options.isArray })]
			: [],
		options.type === String
			? [IsString({ each: options.isArray }), ...(options.isEmpty === false && !options.isArray ? [IsNotEmpty()] : [])]
			: [],
		options.type === Boolean ? [IsBoolean({ each: options.isArray })] : [],
		options.type === Date ? [IsDate({ each: options.isArray })] : [],
		options.enum ? [IsEnum(options.enum, { each: options.isArray })] : [],
		options.isArray ? [IsArray(), options.isEmpty ? [] : [ArrayNotEmpty()]].flat() : [],
		options.type === Object ? [IsObject()] : [],
		isClassType || options.isObject
			? [ValidateNested({ each: options.isArray }), ...(options.isArray ? [] : [IsObject()])]
			: [],
		options.pattern ? [Matches(options.pattern)] : [],
		SwaggerApiProperty(options.enum ? ({ ...options, type: undefined } as ApiPropertyOptions) : options),
	].flat();

	if (options.max !== undefined) {
		decorators.push(Max(options.max));
	} else if (propertyValidationRule?.max !== undefined) {
		decorators.push(Max(propertyValidationRule.max));
	}

	if (options.min !== undefined) {
		decorators.push(Min(options.min));
	} else if (propertyValidationRule?.min !== undefined) {
		decorators.push(Min(propertyValidationRule.min));
	}

	if (options.minLength !== undefined) {
		decorators.push(MinLength(options.minLength));
	}

	if (options.maxLength !== undefined) {
		decorators.push(MaxLength(options.maxLength));
	}

	return applyDecorators(...decorators);
};

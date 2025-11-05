"use client";
import React from "react";
import { Control } from "react-hook-form";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { FormFieldType } from "./forms/PatientForm";
import { Label } from "@radix-ui/react-label";
import Image from "next/image";
import PhoneInput from "react-phone-number-input";

import "react-phone-number-input/style.css";
import { E164Number } from "libphonenumber-js";
import DatePicker from "react-datepicker";
import { Checkbox } from "@/components/ui/checkbox"

import "react-datepicker/dist/react-datepicker.css";
import { Select, SelectValue , SelectTrigger,SelectContent } from "./ui/select";
import { Fira_Code } from "next/font/google";



interface CustomProps {
  control: Control<any>;
  fieldType: FormFieldType;
  name: string;
  label?: string;
  placeholder?: string;
  iconSrc?: string;
  iconAlt?: string;
  disabled?: string;
  dateFormat?: string;
  showTimeSelect?: boolean;
  children?: React.ReactNode;
  renderSkelton?: (field: any) => React.ReactNode;
}

export const RenderField = ({
  field,
  props,
}: {
  field: any;
  props: CustomProps;
}) => {
  const { fieldType, iconSrc, iconAlt, placeholder, showTimeSelect, dateFormat,renderSkelton } = props;
  switch (props.fieldType) {
    case FormFieldType.INPUT:
     return (
        <div className="flex rounded-md border border-dark-500 bg-dark-400">
          {props.iconSrc && (
            <Image
              src={props.iconSrc}
              height={24}
              width={24}
              alt={props.iconAlt || "icon"}
              className="ml-2"
            />
          )}
          <FormControl>
            <Input
              placeholder={props.placeholder}
              {...field}
              className="shad-input border-0"
            />
          </FormControl>
        </div>
      );
      break;
    case FormFieldType.PHONE_INPUT:

       return (
        <FormControl>
          <PhoneInput
            defaultCountry="US"
            placeholder={props.placeholder}
            international
            withCountryCallingCode
            value={field.value as E164Number | undefined}
            onChange={field.onChange}
            className="input-phone"
          />
        </FormControl>
      );
      break;
      case FormFieldType.DATE_PICKER:
        return (
            <div className="flex rounded-md border border-dark-500 bg-dark-400 w-full">
          <Image
            src="/assets/icons/calendar.svg"
            height={24}
            width={24}
            alt="user"
            className="ml-2"
          />
          <FormControl>
            <DatePicker
              showTimeSelect={props.showTimeSelect ?? false}
              selected={field.value}
              onChange={(date: Date|null) => field.onChange(date)}
              timeInputLabel="Time:"
              dateFormat={props.dateFormat ?? "MM/dd/yyyy"}
              wrapperClassName="date-picker "
             
            />
          </FormControl>
        </div>
        );
      break;

      case FormFieldType.SKELETON:

        return renderSkelton ? (
          renderSkelton(field)
        ) : null;
      break;
      case FormFieldType.TEXTAREA:
        return(
            <div>
              <FormControl>
                <Textarea
                  placeholder={placeholder}
                  {...field}
                  className="shad-input border-0 resize-none h-32"
                />
              </FormControl>
            </div>
          )
  break;
  case FormFieldType.SELECT:
    return(
      <div>
        <FormControl >
          <Select
            {...field}
           onValueChange={field.onChange}
          defaultValue={field.value}>
            <SelectTrigger className="shad-input border-0">
              <SelectValue placeholder={placeholder} />

            </SelectTrigger>
            <SelectContent>
              {props.children}
            </SelectContent>
          </Select>
        </FormControl>
      </div>
    );
    break;
    case FormFieldType.CHECKBOX:
      return(
        <div>
        <FormControl>
         <div className="flex items-center gap-2 text-dark-700">
           <Checkbox
            id={props.name}
            checked={field.value}
            onCheckedChange={field.onChange}
          />
          <Label htmlFor={props.name} className="">{props.label}</Label>
        
         </div>
         </FormControl>
      </div>
      )

}
}
const CustomFormField = (props: CustomProps) => {
  const { control, fieldType, name, label } = props;
  return (
    
      <FormField
        control={control}
        name={name}
        render={({ field }) => (
          <FormItem>
            {fieldType !== "checkbox" && label && (
              <FormLabel>{label}</FormLabel>
            )}
            <RenderField field={field} props={props} />
            <FormMessage className="shad-error" />
          </FormItem>
        )}
      />
   
  );
};

export default CustomFormField;

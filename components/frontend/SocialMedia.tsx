import React from 'react'
import { Mail,Phone,MapPin  } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import Link from 'next/link';
import { cn } from '@/lib/utils';


const socialLink = [
    {
        title: "Gmail",
        href: "https://mail.google.com/mail",
        icon: <Mail className='w-5 h-5' />
    },
    {
        title: "Phone",
        href: "https://mail.google.com/mail",
        icon: <Phone className='w-5 h-5' />
    },
    {
        title: "Location",
        href: "https://mail.google.com/mail",
        icon: <MapPin className='w-5 h-5' />
    }
]

interface Props {
    className? :string;
    iconClassName? :string;
    tooltipClassname?: string;
}

function SocialMedia({className, iconClassName, tooltipClassname}:Props) {
  return (
    <TooltipProvider>
        <div className={cn("flex items-center gap-3.5", className)}>
            {socialLink?.map((item)=>(
                //<Tooltip>
                    //<TooltipTrigger>
                        <Link href={item?.href} key={item?.title} target='_blank'
                        className={cn("p-2 border rounded-full hover:text-white hover:border-shop_light_green hoverEffect",
                            iconClassName
                        )}>
                            {item?.icon}
                        </Link>
                    //</TooltipTrigger>
                    //<TooltipContent>
                        //{item?.title}
                    //</TooltipContent>
                //</Tooltip>
            ))}
        </div>
    </TooltipProvider>
  )
}

export default SocialMedia

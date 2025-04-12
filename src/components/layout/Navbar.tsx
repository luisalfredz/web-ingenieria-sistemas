"use client";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
import Link from "next/link";
import ModeToggle from "../ThemeModeToggle";
import { usePathname } from "next/navigation";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../ui/drawer";
import { ChevronDown, CircleX, Menu } from "lucide-react";
import { Separator } from "../ui/separator";
import Image from "next/image";
import React, { useState } from "react";
import DrawerLink from "../DrawerLink";
import { cn } from "@/lib/utils";

const menuItems = [
  {
    title: "Inicio",
    url: "/",
  },
  {
    title: "Acerca de",
    url: "/acerca-de",
  },
  {
    title: "Posgrado",
    url: "/posgrado",
  },
  {
    title: "Instituto de Investigacion",
    url: "/instituto-investigacion",
  },
  {
    title: "Noticias y eventos",
    url: "/noticias-eventos",
    subMenu: [
      {
        title: "Ofertas academicas",
        url: "/noticias-eventos/ofertas",
      },
      {
        title: "Publicaciones",
        url: "/noticias-eventos/publicaciones",
      },
      {
        title: "Gaceta",
        url: "/noticias-eventos/gaceta",
      },
      {
        title: "Eventos",
        url: "/noticias-eventos/eventos",
      },
      {
        title: "Convocatorias",
        url: "/noticias-eventos/convocatorias",
      },
      {
        title: "Cursos",
        url: "/noticias-eventos/cursos",
      },
      {
        title: "Seminarios",
        url: "/noticias-eventos/seminarios",
      },
    ],
  },
];

const Navbar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const isActive =
    "border-b-4 border-b-[var(--primary)] dark:border-b-[var(--primary)]";

  return (
    <div className="fixed z-[40] top-0 left-0 right-0 bg-background border-b opacity-95">
      <div className="container mx-auto flex items-center justify-between h-[5rem] ">
        {/* Logo section */}
        <div className="flex items-center">
          <Image
            src="/img/logos/ingenieria-de-sistemas.webp"
            alt="Logo"
            className="mr-2 w-12 lg:w-[4rem] 2xl:w-16 rounded-xl"
            width={100}
            height={50}
          />
          <h1 className="uppercase font-bold 2xl:text-xl">
            {process.env.NEXT_PUBLIC_APP_NAME}
          </h1>
        </div>
        {/* Navigation section */}
        <div className="flex items-center gap-2">
          <Menubar className="border-none hidden lg:inline">
            <div className="flex items-center">
              {menuItems.map((data, _index) =>
                !data.subMenu ? (
                  <Link
                    key={`menu-${_index}`}
                    href={data.url}
                    className={cn(
                      "mx-3 py-1.5 text-foreground dark:text-gray-300 rounded-none text-sm bg-background uppercase 2xl:text-[18px] border-b-4 border-b-transparent hover:text-primary hover:dark:text-primary hover:border-b-primary",
                      pathname === data.url && isActive && "border-b-primary"
                    )}
                  >
                    {data.title}
                  </Link>
                ) : (
                  <MenubarMenu key={`menu-${_index}`}>
                    <MenubarTrigger
                      className={cn(
                        "uppercase 2xl:text-[18px] px-0 mx-3 rounded-none  border-b-4 border-b-transparent text-foreground dark:text-gray-300 hover:text-primary hover:dark:text-primary hover:border-b-primary cursor-pointer",
                        pathname.includes(data.url) && isActive
                      )}
                    >
                      {data.title} <ChevronDown size={20} />
                    </MenubarTrigger>
                    <MenubarContent>
                      {data.subMenu.map((subData, _subIndex) => (
                        <MenubarItem
                          key={`subMenu-${_subIndex}`}
                          className={`2xl:text-lg ${pathname.includes(subData.url) && "bg-primary"}`}
                        >
                          <Link
                            href={subData.url}
                            className="block w-full h-full"
                            onClick={() => setIsOpen(false)}
                          >
                            {subData.title}
                          </Link>
                        </MenubarItem>
                      ))}
                    </MenubarContent>
                  </MenubarMenu>
                )
              )}
            </div>
          </Menubar>
          <ModeToggle />

          {/* para dispositivos mobiles y tables */}
          <Drawer open={isOpen} onOpenChange={setIsOpen}>
            <DrawerTrigger className="lg:hidden">
              <Menu />
            </DrawerTrigger>
            <DrawerContent className="h-[75%] ">
              <DrawerHeader className="overflow-y-auto max-h-[calc(75vh-4rem)]">
                <DrawerTitle className="text-2xl mb-4">
                  Menú de Navegación
                </DrawerTitle>
                <div className="flex flex-col space-y-4">
                  {menuItems.map((data, index) =>
                    !data.subMenu ? (
                      <React.Fragment key={`menu-${index}`}>
                        <DrawerLink
                          href={data.url}
                          onNavigate={() => setIsOpen(false)}
                          className={`${
                            pathname === data.url
                              ? "text-blue-600 dark:text-blue-400"
                              : ""
                          } text-lg font-medium`}
                        >
                          {data.title}
                        </DrawerLink>
                        <Separator />
                      </React.Fragment>
                    ) : (
                      <React.Fragment key={`menu-${index}`}>
                        <div className="space-y-2">
                          <h3 className="text-lg font-bold">{data.title}</h3>
                          <div className="flex flex-col space-y-2 pl-4">
                            {data.subMenu.map((subData, subIndex) => (
                              <DrawerLink
                                key={`subMenu-${subIndex}`}
                                href={subData.url}
                                onNavigate={() => setIsOpen(false)}
                              >
                                {subData.title}
                              </DrawerLink>
                            ))}
                          </div>
                        </div>
                        <Separator />
                      </React.Fragment>
                    )
                  )}
                </div>
              </DrawerHeader>
              <DrawerFooter>
                <DrawerClose className="flex justify-center">
                  <CircleX size={30} />
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

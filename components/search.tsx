'use client'
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { ChangeEventHandler, use } from "react";
import { useDebouncedCallback } from "use-debounce";

export default function Search() {
  const router = useRouter();
  const pathname = usePathname();  //เพื่อให้รู้ว่าเราอยู่ path ไหน
  const searchParams = useSearchParams();
  

  const debounced = useDebouncedCallback((search: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (search) {
      params.set("search", search);
    } else {
      params.delete("search");
    }
    router.push(`${pathname}?${params.toString()}`);
  }, 500);

  const handleChange: ChangeEventHandler<HTMLInputElement> = (e) => {
    debounced(e.target.value);
  };
  return (
    <input
      type="text"
      className="grow border border-gray-300 rounded-lg px-3 py-1.5 outline-none"
      placeholder="Search todo..."
      onChange={handleChange}
      defaultValue={searchParams.get('search') ?? ''}  //ถ้าไม่มีให้เป็นค่าว่าง
    />
  );
}

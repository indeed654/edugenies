"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

export function Brand() { return <Link href="/" className="flex items-center gap-2 font-heading font-bold tracking-tight"><span className="grid h-8 w-8 place-items-center rounded-[10px] bg-gradient-to-br from-indigo-400 to-violet-600 shadow-lg shadow-indigo-500/30"><Sparkles size={16}/></span>EduGenie<span className="text-indigo-300">AI</span></Link>; }
export function Nav() { return <header className="sticky top-4 z-50 mx-auto mb-[-65px] flex max-w-6xl px-4"><nav className="glass flex w-full items-center justify-between rounded-2xl px-3 py-2 sm:px-4"><Brand/><div className="hidden items-center gap-6 text-sm text-slate-300 md:flex"><a href="#experience" className="hover:text-white">Experience</a><a href="#features" className="hover:text-white">Intelligence</a><a href="#pricing" className="hover:text-white">Pricing</a></div><motion.div whileHover={{scale:1.03}} whileTap={{scale:.98}}><Link href="/signup" className="button-primary !px-4 !py-2">Start learning <ArrowUpRight size={15}/></Link></motion.div></nav></header>; }

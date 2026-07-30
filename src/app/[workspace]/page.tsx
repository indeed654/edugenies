import { notFound } from "next/navigation"; import { getModule,WorkspaceModule } from "@/components/product/WorkspaceModule";
export default async function WorkspaceRoute({params}:{params:Promise<{workspace:string}>}){const {workspace}=await params;if(!getModule(workspace))notFound();return <WorkspaceModule slug={workspace}/>}

import {NextResponse} from "next/server";


export async function POST(req:any,res:any) {
    try{
    
        const formData = await req.formData();
        const file = formData.getAll('file')
        console.log("file =====>", file)
      
        return NextResponse.json({status:"success", "msg":"success"})
    }
    catch (e) {
        return  NextResponse.json({status:"fail",data:e})
    }
}
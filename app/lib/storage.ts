import { supabase } from "./supabase";


// رفع PDF
export async function uploadPdf(file: File) {

  const safeName = file.name.replace(/[^\w.-]/g, "-");

  const fileName = `${Date.now()}-${safeName}`;


  const { error } = await supabase.storage
    .from("files")
    .upload(fileName, file);


  if (error) {

    console.log("PDF UPLOAD ERROR:", error);

    throw error;

  }



  const { data } = supabase.storage
    .from("files")
    .getPublicUrl(fileName);


  return data.publicUrl;

}




// رفع فيديو
export async function uploadVideo(file: File) {

  const safeName = file.name.replace(/[^\w.-]/g, "-");

  const fileName = `${Date.now()}-${safeName}`;


  const { error } = await supabase.storage
    .from("videos")
    .upload(fileName, file);



  if (error) {

    console.log("VIDEO UPLOAD ERROR:", error);

    throw error;

  }



  const { data } = supabase.storage
    .from("videos")
    .getPublicUrl(fileName);



  return data.publicUrl;

}
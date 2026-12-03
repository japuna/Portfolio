export type WorkOption = "UX_design_development" | "Animation" | "Illustration" | "Graphic Design"

export type Category = {
    id: string,
    Name: string
    Description?: string
    KeyWord?: WorkOption

}

export type ImageInfo = {
    id: string,
    Name: string,
    Description: string,
    Image: string,
    Technology:string
    Video?:string
}
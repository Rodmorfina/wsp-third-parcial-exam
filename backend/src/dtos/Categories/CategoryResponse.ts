export class CategoryResponseDTO{
    private constructor(
        private id:number,
        private name:string,
        private description:string
    ){}

    public static create(obj:unknown){
        if(!obj || typeof obj !=='object'){
            throw new Error('invalid data')
        } 
        const {name, description, id } = obj as Record<string, unknown>;
        if (!name || typeof name!=='string' || !name.trim()) {
            throw new Error('name is required');
        }
        if (!id || typeof id!=='number' || id<0) {
            throw new Error('id is required');
        }
        if (!description || typeof description !=='string' || !description.trim()) {
            throw new Error('description is required');
        }

        return new CategoryResponseDTO(id, name, description);
    }


}
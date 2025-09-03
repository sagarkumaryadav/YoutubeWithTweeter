const asyncHandler = (requestHandler) =>{
    return (req, res, next) =>{
        Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err))
    }
}



export {asyncHandler}

// OROROR  ----RAPPER TO USE IT DIRECTLY
// const asyncHandler = (fn) => async(req, resizeBy, next) =>{
//     try{
//         await fn(req, res, next)
//     }catch(error){
//         res.status(error.Code || 500).json({
//             success: false,
//             message: err.message
//         })
//     }
// }
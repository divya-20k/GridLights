import { useEffect } from "react";
import { useState } from "react";

export default function({boxes , setBoxes}){
    let [selecedBoxes , setSelectedBoxes] = useState([]);
    let [isAnimating , setIsAnimating] = useState(false);
    // console.log("selected Boxes -->",selecedBoxes);
    // console.log("Boxes-->",boxes)
    console.log(isAnimating);
    function handleSelection(e){
       if(e.target.className === "boxes"){
            return;
       }
    //    console.log(e.target.getAttribute("id"));
       setBoxes((boxes)=>{
            return boxes.map((box)=>{
                
                if(box.idx == e.target.getAttribute("id")){
                   
                    let updatedBox=  {...box , isClicked : true};
                    setSelectedBoxes((selecedBoxes)=>{
                      return  [...selecedBoxes , updatedBox]
                    })

                    return updatedBox;
                }
                return box;
           })
       })

      
       
     
    }

    useEffect(()=>{
        if(selecedBoxes && boxes &&  selecedBoxes.length === boxes.length){
             setIsAnimating(true);
        // console.log(selecedBoxes)
            for(let i = boxes.length-1 ; i >=0 ; i--){
                setTimeout(()=>{
                    // console.log("in set time out")
                    setBoxes((boxes)=>{
                        return boxes.map((box)=>{
                            if(box.idx == selecedBoxes[i].idx){
                                return {...box , isClicked : false};
                            }
                            return box;
                        })
                    })
                }, (boxes.length - i )*1000 )
            }
            setTimeout(()=>{
                 setIsAnimating(false);
                setSelectedBoxes([]);
            },(boxes.length + 1)*1000);

       }
    },[selecedBoxes]);

     
    return (
        <div className="boxes" onClick={(e )=>{handleSelection(e)}}>
            {
                boxes.map((box)=>{
                    return (
                        <div className={ `${box.isClicked ? "clicked disabled " : ""}box ${isAnimating  ? "disabled" : ""}`
                    }  id={box.idx}  key={box.idx}  >
                            {box.idx}
                        </div>
                    )
                })
            }
       
        </div>
    )
}
import styled from "styled-components";

export const CardContainer = styled.div`
    box-shadow: 0 4px 20px 5px rgba(0, 0, 0, 0.1);
    background: #fff;
    border-radius: 15px;
    width: 300px;
    height: 350px;
`
export const CardImage = styled.img`
    width: 280px;
    height: 170px;  
    border-radius: 10px;
    background-color: yellow;
    margin: 10px;
`

export const CardTitle = styled.h2`
    font-weight: bold;
    font-size: 16px;
    color: #000;
    margin-left: 20px;
    margin-top: 0;
    margin-bottom: 18px;
`
export const CardText = styled.p`
    font-weight: 500;
    font-size: 12px;
    line-height: 167%;
    color: #abb3ba;
    margin:0 20px;
    
`
export const ButtonGroups = styled.div`
display: flex;
    margin-top: 20px;
    margin-left: 20px;
    gap: 13px;
`
export const SeeMoreButton = styled.button`
    border-radius: 5px;
    width: 86px;
    height: 30px;
    background: #4e71fe;
    font-weight: 700;
    font-size: 10px;
    line-height: 200%;
    color: #fff;
    padding: 1px;
`

export const SaveButton = styled (SeeMoreButton)`
    background-color: #ffffff;
    color: #4E71FE;
    border: 2px solid #4e71fe;
    padding: 1px;
`

import {ButtonGroups, CardContainer, CardImage, CardText, CardTitle, SaveButton, SeeMoreButton} from "./Card.styles.ts";
import cardImage from"../assets/image/cardimage.png";

export const Card =()=>{
    return (
        <CardContainer>
            <CardImage src={cardImage} alt="Deasert image"/>
            <CardTitle>Headline</CardTitle>
            <CardText>Faucibus. Faucibus. Sit sit sapien sit tempusrisu ut. Sit molestie ornare in venen.</CardText>
            <ButtonGroups>
                <SeeMoreButton>See more</SeeMoreButton>
                <SaveButton>Save</SaveButton>
            </ButtonGroups>
        </CardContainer>
    );
};


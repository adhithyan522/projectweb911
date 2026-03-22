import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-course',
  imports: [],
  templateUrl: './course.html',
  styleUrl: './course.css',
})
export class Course {

  courses=[
    {
      id:1,
      Title:'Python Programming',
      description:'Some quick example text to build on the card title and make up the bulk of the cards content.',
      Image:'python.png'
    },
    {
      id:2,
      Title:'Advanced Java Programming',
      description:'Some quick example text to build on the card title and make up the bulk of the cards content.',
      Image:'javaa.png'
    },
    {
      id:3,
      Title:'Full-Stack Web Development',
      description:'Some quick example text to build on the card title and make up the bulk of the cards content.',
      Image:'stack.png'
    },
    {
      id:4,
      Title:'Mobile App Development',
      description:'Some quick example text to build on the card title and make up the bulk of the cards content.',
      Image:'app.png'
    },
    {
      id:5,
      Title:'Machine Learning and AI Fundamentals',
      description:'Some quick example text to build on the card title and make up the bulk of the cards content.',
      Image:'machine.png'
    },
    {
      id:6,
      Title:'Deep Learning with TensorFlow',
      description:'Some quick example text to build on the card title and make up the bulk of the cards content.',
      Image:'deep.png'
    },
    {
      id:7,
      Title:'Cybersecurity & Networking',
      description:'Some quick example text to build on the card title and make up the bulk of the cards content.',
      Image:'cyber.png'
    },
    {
      id:8,
      Title:'Blockchain & Cryptocurrency Development',
      description:'Some quick example text to build on the card title and make up the bulk of the cards content.',
      Image:'block.png'
    },
    {
      id:9,
      Title:'Ethical Hacking & Penetration Testing',
      description:'Some quick example text to build on the card title and make up the bulk of the cards content.',
      Image:'ethical.png'
    }
  ] 

}

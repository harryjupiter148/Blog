import type { Config } from "@netlify/functions";

const blogPost = {
  title: "Stay Hydrated Always",
  category: "Health",
  description:
    "This blog discusses about staying hydrated and why it is necessary.",
  content1:
    "Staying hydrated means maintaining an adequate level of fluids in the body by drinking enough water and other healthy liquids throughout the day. Water is an essential part of life, making up about 60% of the human body. It plays a vital role in nearly every bodily function, from regulating temperature to aiding digestion. Therefore, staying hydrated is not just a matter of quenching thirst but a fundamental requirement for good health and overall well-being.",
  content2:
    "One of the most important reasons to stay hydrated is that water helps regulate body temperature. During physical activity or exposure to heat, the body produces sweat to cool itself down. When a person is dehydrated, the body loses its ability to control temperature efficiently, which can lead to overheating or heat exhaustion. Similarly, water supports the digestive system by helping break down food and absorb nutrients. It also prevents constipation by keeping the digestive tract smooth and functioning properly.",
  content3:
    "Proper hydration also plays a crucial role in maintaining energy levels and brain function. Even mild dehydration can cause fatigue, dizziness, and headaches. Since water helps transport oxygen and nutrients to cells, it ensures that the body maintains steady energy throughout the day. In addition, the brain, which is largely made up of water, relies on proper hydration for focus, alertness, and clear thinking. A lack of water can lead to poor concentration, mood swings, and slower mental performance.",
  content4:
    "Hydration is equally important for physical health. Water lubricates the joints and muscles, reducing stiffness and preventing cramps during exercise or daily movement. It also promotes healthy skin by maintaining elasticity and preventing dryness, giving the skin a more youthful and radiant appearance. Moreover, water plays a key role in detoxification, helping the kidneys and liver remove waste products and toxins from the body through urine and sweat.",
  content5:
    "Finally, staying hydrated supports the circulatory and heart systems. Water helps maintain blood volume and flow, ensuring that the heart does not have to work too hard to pump blood. Dehydration thickens the blood, making circulation more difficult and increasing strain on the heart. To stay properly hydrated, it is important to drink water regularly, eat water-rich foods such as fruits and vegetables, and avoid excessive intake of dehydrating substances like caffeine and alcohol.",
  content6:
    "In conclusion, staying hydrated is essential for the proper functioning of the body and mind. It boosts energy, supports digestion, enhances focus, and helps maintain healthy organs, skin, and circulation. Developing a habit of drinking enough water each day is one of the simplest yet most powerful steps toward maintaining good health and living an active, balanced life.",
};

export default async (req: Request) => {
  if (req.method === "GET") {
    console.log("Post visited!");
    return new Response(JSON.stringify(blogPost), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  if (req.method === "POST") {
    const data = await req.json();
    console.log("Received blog post request:", data);

    if (
      !data.title ||
      !data.category ||
      !data.description ||
      !data.content1 ||
      !data.content2 ||
      !data.content3 ||
      !data.content4 ||
      !data.content5 ||
      !data.content6
    ) {
      return new Response(
        JSON.stringify({ message: "Invalid blog post data" }),
        {
          status: 400,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
    }

    return new Response(
      JSON.stringify({ message: "Blog post created successfully", data }),
      {
        status: 201,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }

  return new Response(JSON.stringify({ message: "Method not allowed" }), {
    status: 405,
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const config: Config = {
  path: "/api/posts",
};

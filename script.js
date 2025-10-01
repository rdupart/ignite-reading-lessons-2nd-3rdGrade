// Original lesson data from your files - exact stories as provided
const lessons = {
    69: {
        title: "Fishing Adventure",
        focus: "Reading comprehension and vocabulary building",
        reading: `Kate hatched a thrilling plan. She snatched a bucket and some poles from the hutch. "Let's go!" Kate yelled to her friend Mitch. They headed to the lake for a fishing adventure. Mitch catches a fish! They were so excited about their catch. Kate and Mitch took their bucket and poles with them to the lake. At the lake, they caught several fish. They put the fish they caught in their bucket. When they got home, Kate and Mitch cooked the fish for dinner. Kate suggested the fish could be their meal for the evening.`,
        vocab: ["bucket", "hutch", "catch", "pitch", "plan", "fish", "lake", "yell"],
        comprehension: [
            "What did Kate and Mitch take with them to the lake?",
            "What did Kate and Mitch catch at the lake?",
            "Where did Kate and Mitch put the fish they caught?",
            "What did Kate and Mitch do with the fish when they got home?",
            "What did Kate suggest the fish could be?"
        ]
    },
    70: {
        title: "Calvin's Lodge",
        focus: "Reading comprehension and vocabulary building", 
        reading: `Calvin has a lodge at the edge of the glen. The lodge has a fridge and a TV. You can see many animals move from place to place by the lake. Calvin and his children have lots of fun at the lodge. The lodge is located at the edge of the glen. Inside the lodge you can find a fridge and a TV. You reach the lodge by crossing a bridge. Calvin and his children enjoy watching animals and relaxing at the lodge. What makes the lodge special is its beautiful location by the lake.`,
        vocab: ["edge", "lodge", "bridge", "gem", "glen", "fridge", "animals", "children"],
        comprehension: [
            "Where is Calvin's lodge located?",
            "What can you find inside the lodge?",
            "How do you reach the lodge?",
            "What do Calvin and his children do at the lodge?",
            "What makes the lodge special?"
        ]
    },
    71: {
        title: "Robin and Stitch",
        focus: "Reading comprehension and vocabulary building",
        reading: `Robin is walking Stitch the bulldog. Robin tosses a stick and Stitch dashes to fetch it. The stick lands on the edge of the ditch. Robin tosses the stick and Stitch jumps to catch it. When the stick lands on the edge of the ditch, Robin carefully retrieves it. When Robin yells for Stitch to stop, the dog listens and stops running. After grabbing the stick, Robin throws it again for Stitch to fetch.`,
        vocab: ["ditch", "stick", "edge", "catch", "bulldog", "fetch", "dash", "jump"],
        comprehension: [
            "What is the name of the bulldog in the story?",
            "Where does Robin toss the stick?",
            "What does Robin do when the stick lands on the edge of the ditch?",
            "How does Stitch react when Robin yells for him to stop?",
            "What does Robin do after grabbing the stick?"
        ]
    },
    72: {
        title: "Wild West Gold Rush",
        focus: "Reading comprehension and vocabulary building",
        reading: `Long ago, bold men and women drove west to find gold. They left their old lives behind in hopes of being rich. Mines exploded with gold that could be sold for lots of cash. Most people who went to find gold didn't find any. If they didn't find gold, people worked other jobs to make money. People sold the gold they found for cash. There they told the tale of their happy time in the Wild West gold rush.`,
        vocab: ["wild", "rush", "gold", "sold", "bold", "mines", "cash", "west"],
        comprehension: [
            "Why did people go to the Wild West?",
            "What happened to most people who went to find gold?",
            "What did people do if they didn't find gold?",
            "What did people do with the gold they found?",
            "What did people say about their time in the Wild West?"
        ]
    },
    73: {
        title: "Plane Racing",
        focus: "Reading comprehension and vocabulary building",
        reading: `Tyrell and Franklin love planes. They love to see 
them fly in the sky. Once, Tyrell and Franklin went to 
see four planes race. There was a red plane, a 
white plane, a pink plane, and a black plane. “I 
bet the red plane will win!” said Tyrell. “I think the 
white one will win!” said Franklin.  
Tyrell and Franklin spy the planes as they fly by 
in the sky. In the end, the black plane made it to 
the finish line. “Oh well! The red and white planes 
can try to win next time,” said Tyrell.`,
        vocab: ["sky", "fly", "spy", "line", "planes", "race", "red", "white"],
        comprehension: [
            "What color was the plane that Tyrell thought would win?",
            "What color was the plane that Franklin thought would win?",
            "Which plane actually won the race?",
            "How many planes raced in total?",
            "What did Tyrell say when the black plane won?"
        ]
    },
    74: {
        title: "Lily's Puppy",
        focus: "Reading comprehension and vocabulary building",
        reading: `Lily had been wishing for a puppy for a long time. She wanted a fluffy puppy to run and jump with. She went to the pet shop and picked a tiny puppy. Cody is the best puppy for this girl. Lily is seven years old. Lily wanted a puppy because she wanted a friend to play with. Lily went to the pet shop to get her puppy. Lily named her puppy Cody. Her parents finally agreed to let Lily have a puppy.`,
        vocab: ["puppy", "tiny", "happy", "silly", "fluffy", "jump", "pet", "shop"],
        comprehension: [
            "How old is Lily?",
            "Why did Lily want a puppy?",
            "Where did Lily go to get her puppy?",
            "What did Lily name her puppy?",
            "Who finally agreed to let Lily have a puppy?"
        ]
    },
    75: {
        title: "Uncle Billy's Candy Shop",
        focus: "Reading comprehension and vocabulary building",
        reading: `Uncle Billy wanted to take Able to the candy shop. Able wanted a sample of the maple fudge. Able, with a giggle, asked for the maple fudge. Uncle Billy got a little box of fudge for Able to take back home. Uncle Billy and Able took a shuttle to the candy shop. Able wanted to sample the maple fudge at the candy shop. After tasting the maple fudge, Able felt delighted. Uncle Billy got a little box of fudge for Able to take back home. Able described the maple fudge as delicious.`,
        vocab: ["shuttle", "maple", "sample", "table", "candy", "fudge", "giggle", "uncle"],
        comprehension: [
            "What did Uncle Billy and Able take to the candy shop?",
            "What did Able want to sample at the candy shop?",
            "How did Able feel after tasting the maple fudge?",
            "What did Uncle Billy get for Able to take back home?",
            "How did Able describe the maple fudge?"
        ]
    },
    76: {
        title: "Jungle Adventure",
        focus: "Reading comprehension and vocabulary building",
        reading: `Salma and Felix are going on a trip to the jungle. They packed their duffle bags and got on a plane to Brazil. In the jungle, they saw an anaconda in the grass. The lion looked hungry and dashed to find a yummy snack. Salma and Felix saw many animals in the jungle including an anaconda and a lion. Salma and Felix got to the jungle by taking a plane to Brazil. Salma and Felix rode a shuttle to the airport. The lion looked hungry. Salma and Felix said seeing the animals was amazing and educational.`,
        vocab: ["jungle", "hungry", "tangled", "yummy", "duffle", "plane", "anaconda", "Brazil"],
        comprehension: [
            "What did Salma and Felix see in the jungle?",
            "How did Salma and Felix get to the jungle?",
            "Where did Salma and Felix ride a shuttle to?",
            "What did the lion look like?",
            "What did Salma and Felix say about seeing the animals?"
        ]
    },
    77: {
        title: "ar /ar/ - The Garden",
        focus: "Learning the 'ar' sound as in 'garden', 'farm', 'cart'",
        reading: `Omar loves to be in his garden on his farm. While it is still dark, he drags his old cart across the yard to the barn. He fills the cart with plants for the garden. When he gets to the garden, he looks at the plants one by one. Then he finds them all the best place to live. He finds big spaces for the large plants. He finds shade for the plants that do not like the harsh sun. He gives them all just what they want and makes sure they are happy. Then he sits on his deck and looks at his garden with pride.`,
        vocab: ["garden", "farm", "cart", "yard", "barn", "large", "harsh", "dark"],
        comprehension: [
            "What does Omar do early in the morning?",
            "Why does Omar fill the cart with plants?", 
            "What does Omar do when he gets to the garden?",
            "Where does Omar find big spaces for the large plants?",
            "What does Omar do after he finishes his work in the garden?"
        ]
    },
    78: {
        title: "or /or/, ore /or/ - Marvel at the Shore",
        focus: "Learning the 'or' and 'ore' sounds as in 'shore', 'storm', 'more'",
        reading: `Cory and his horse, North, traveled to the shore. Cory held on to North's mane as North galloped across the sand. They arrived at the shore before anyone else. There had been a storm at sunset, so this morning the shore was a marvel. There were hundreds of starfish along the shoreline. The starfish got pulled to the shore in the storm. They were so pretty, but if they were left on the shore they would dry up. Cory jumped off North's back. He picked up starfish one by one and placed them back where they came from. Cory was happy he could transport the starfish back home.`,
        vocab: ["shore", "horse", "storm", "more", "before", "transport", "north", "short"],
        comprehension: [
            "Why did Cory and North travel to the shore?",
            "How did Cory feel about the starfish on the shore?",
            "What happened to the starfish during the storm?",
            "What did Cory do to help the starfish?",
            "Why was Cory happy?"
        ]
    },
    79: {
        title: "ar, or, ore review - Trip to the Market", 
        focus: "Reviewing 'ar', 'or', and 'ore' sounds",
        reading: `Mom and Marcus went to the market. They wanted to pick up some pork, corn, rice, and a jar of mango jelly. They liked this market more than the large store with all the people. The market was on a farm. Mom parked the car and Marcus got the cart. This would be a short trip since they only wanted four things. Marcus got the rice and jar of mango jelly. Mom picked up the pork and corn. Once they had all their items, they gave the saleswoman their cash. Then, they departed the market. They got back in their car and drove home for a yummy lunch.`,
        vocab: ["market", "pork", "corn", "more", "large", "farm", "parked", "cart"],
        comprehension: [
            "What did Mom and Marcus want to pick up at the market?",
            "Where was the market located?",
            "Who got the cart at the market?",
            "How many items did Mom and Marcus want to buy?",
            "What did Mom and Marcus do after they bought their items?"
        ]
    },
    80: {
        title: "er /er/ - My Sister's Fern",
        focus: "Learning the 'er' sound as in 'sister', 'fern', 'water'",
        reading: `My sister adores plants. She wants to be a farmer or a gardener when she gets older. She has a number of plants at home, but the plant she loves the most is a fern. She has five different kinds of ferns in her backyard. When the ferns are on the verge of wilting, she uses her mister to get them wet. After that, they perk back up. If it is too hot, she gives the ferns some shade on the porch. My sister thinks there is nothing more pretty than a fern!`,
        vocab: ["sister", "fern", "farmer", "gardener", "number", "different", "water", "after"],
        comprehension: [
            "What does my sister want to be when she grows up?",
            "How many different kinds of ferns does my sister have in her backyard?",
            "What does my sister do to revive the wilting ferns?",
            "What does my sister think is the most beautiful plant?"
        ]
    },
    81: {
        title: "ir /er/, ur /er/ - A Turtle can Surf!",
        focus: "Learning 'ir' and 'ur' sounds as in 'turtle', 'surf', 'turn'",
        reading: `Irma the turtle loved to surf. Her mother, Shirly, was the first girl surfer in their turtle village, and Irma wanted to be just like her. Every morning Irma would rush to the shoreline. When she was surfing, Irma would do flips and turns. She would twirl like a twister. All the other animals were shocked that a girl turtle could surf so well! Irma would just yell, "A girl can do anything!" just like her mother told her. Irma would surf until sunset. When the sun was no longer in the sky, she would skip back home. Once she was home, she would curl up in her turtle bed and relax.`,
        vocab: ["turtle", "surf", "first", "girl", "turns", "twirl", "curl", "hurt"],
        comprehension: [
            "What does Irma love to do?",
            "Who was the first girl surfer in Irma's turtle village?",
            "What does Irma do when she is surfing?",
            "How do the other animals feel about Irma's surfing skills?",
            "What does Irma believe?"
        ]
    },
    82: {
        title: "spelling /er/ - The Worst Pet Ever",
        focus: "Learning different spellings of /er/ sound: er, ir, ur, w+or",
        reading: `Morgan has wanted a pet for a long time. One morning, there was a small box on the table with her name on it. Inside the box, there was a bunch of dirt. Under the dirt was her new pet, a worm! Morgan was sad. She thinks a worm is the worst pet in the world. She wanted a dog or cat or even a hamster, not a squirmy worm! What were her mom and dad thinking? This pet will not work. She started to cry. Just then, mom and dad came in and said, "We got you! It was a joke! We are going to the pet shop!" Morgan was so happy. She wiped her face and gave mom and dad a hug. She was going to get the best pet ever!`,
        vocab: ["worst", "worm", "work", "world", "dirt", "first", "hurt", "turn"],
        comprehension: [
            "What did Morgan find inside the small box?",
            "How did Morgan feel when she saw the worm?",
            "What did Morgan's parents say after seeing her reaction?",
            "How did Morgan react when she found out it was a joke?",
            "What was Morgan's ultimate reaction to the surprise?"
        ]
    },
    83: {
        title: "r-controlled vowels review - Fishing at the Port",
        focus: "Reviewing r-controlled vowel patterns",
        reading: `Travis and his father wanted to go fishing at the port. They drove to the tackle store to pick up some items. They had to get some fishing line and a jar of worms. Travis found the jar of worms under a large rack of fishing poles. His father found the fishing line. He picked the extra sturdy line so they could catch big fish. They gave the clerk a credit card for their items. Travis and his father left the tackle store, got in the car, and drove north to the water. This would be their third trip to the port. Last time, they went home with five fish. This time, they hope to catch more.`,
        vocab: ["port", "store", "clerk", "third", "north", "more", "card", "large"],
        comprehension: [
            "What did Travis and his father need to buy at the tackle store?",
            "Where did Travis find the jar of worms?",
            "Why did Travis's father choose the extra sturdy fishing line?",
            "How did Travis and his father pay for their items at the tackle store?",
            "Where did Travis and his father go after leaving the tackle store?"
        ]
    },
    84: {
        title: "ai /ā/, ay /ā/ - Sunday Fun",
        focus: "Learning 'ai' and 'ay' sounds as in 'Gail', 'Sunday', 'play'",
        reading: `On Sundays, Gail visits her brother at his farm. Gail loves to go to the farm because there is so much to do. She starts the day in the garden. If it did not rain, she sprays the plants with water. Then, Gail and her brother walk on the trail from the garden to the pond. As they walk, Gail hunts for snail shells. When she finds shells, she tucks them in her pocket. She will paint them when she gets home. At the pond, her brother likes to fish. He strings bait onto his fishing pole and waits for a bite. While they wait, Gail plays in the mud and clay. At the end of the day, they walk back up the trail to go home. As they walk, they see the sun set and the day fade away.`,
        vocab: ["Sunday", "Gail", "rain", "trail", "snail", "paint", "bait", "clay"],
        comprehension: [
            "What does Gail do in the garden on Sundays?",
            "What does Gail do with the snail shells she finds?",
            "What does Gail's brother do at the pond?",
            "What does Gail do while her brother fishes?",
            "What do Gail and her brother see as they walk back up the trail?"
        ]
    },
    85: {
        title: "ee /ē/, ea /ē/, ey /ē/ - Deep in the Green Forest",
        focus: "Learning different spellings of long 'e' sound: ee, ea, ey",
        reading: `Once upon a time, there was a fox who lived in a valley. She spent her days deep in the green forest. Each day, she would wake up from her sleep and greet the forest animals. She would say hello to the animals in the trees above her. She would also say hello to the animals who rested by the stream. One morning, the peace of the forest was broken by a horrid scream! The fox looked up to see where the scream came from. She saw a fallen tree. She peeked in and came upon a monkey. The monkey was stuck in the fallen tree. "Can you please help me get free?" pleaded the monkey. "I will try my best," the fox said. The fox pushed very hard and in the end the monkey was freed! "Thank you so much," the monkey said as he leaped into another tree. As the fox walked back to the valley, she beamed with pride for helping the monkey.`,
        vocab: ["deep", "green", "sleep", "trees", "stream", "scream", "free", "three"],
        comprehension: [
            "What kind of animal lived in the valley?",
            "Where did the fox greet the animals each day?",
            "How did the fox help the monkey?",
            "After the monkey was freed, where did he go?",
            "How did the fox feel after helping the monkey?"
        ]
    },
    86: {
        title: "oa /ō/, ow /ō/, oe /ō/ - A Trip to the Coast",
        focus: "Learning different spellings of long 'o' sound: oa, ow, oe",
        reading: `Harvey owns a big yellow boat. Every summer, he takes the boat on a trip to the coast. This time, he wants to bring his friends, Layla and Joe, with him. There is just one problem, Layla can not swim! Layla must be able to swim if she wants to go on the boat. Layla started swim lessons to grow her skills. She even got a swim coach to teach her. She started slow, but Joe helped her get better. After four weeks of lessons, Layla could swim! Now she could paddle, kick, and float all by herself. Layla showed Harvey her skills. Harvey was thrilled! The next day, Harvey and Layla and Joe set sail to the coast.`,
        vocab: ["boat", "coast", "yellow", "grow", "slow", "float", "Joe", "show"],
        comprehension: [
            "What color is Harvey's boat?",
            "Who did Harvey want to bring on the boat?",
            "What was the problem with Layla going on the boat?",
            "How long did it take Layla to learn how to swim?",
            "Who helped Layla become a better swimmer?"
        ]
    },
    87: {
        title: "ie /ī/, igh /ī/ - The Right Job",
        focus: "Learning different spellings of long 'i' sound: ie, igh",
        reading: `Curt is a pilot. This means he must fly planes for work. He sports a white shirt and a necktie when he is on the plane. He has been flying for a long time. Sometimes Curt must fly at night when there is no light in the sky. At night, everyone on the plane is asleep and it is silent. This is peaceful, but sometimes it gets boring. Curt prefers to fly in the daylight. This is when he can see the land below and talk to people. Curt also likes seeing the sights in the places he goes. He delights in exploring the parks, theaters, and stores wherever his flights take him. But what he likes best is being high up in the sky. Being a pilot is the right job for Curt!`,
        vocab: ["fly", "white", "tie", "night", "light", "sight", "high", "right"],
        comprehension: [
            "What does Curt do for work?",
            "What does Curt wear when he is on the plane?",
            "When does Curt prefer to fly?",
            "Why does Curt find flying at night peaceful?",
            "What does Curt enjoy doing in the places he visits?"
        ]
    },
    88: {
        title: "vowel teams review 1 - Aiden's Goal",
        focus: "Reviewing various vowel team patterns",
        reading: `Aiden had to find a way to make money. He needed to save up for his dream car. He wanted to get a jeep, but jeeps are not cheap. He needed to find a job that paid very well, so he could own his dream car. What could he do? Aiden went to his father for advice. His father said he should study. "How will studying get me my dream car?" Aiden asked. His father explained that he could study a trade like welding or carpentry. He could also take more classes to get a degree. People who had a trade or a degree could make a lot of money. Aiden needed to think over what his father had told him. It would take longer to study, but in the end, Aiden would be able to get his dream car and more. After days of thinking, Aiden chose to take more classes. This would help him reach this goal and his next one, whatever that might be. Aiden's father was almost always right.`,
        vocab: ["dream", "cheap", "jeep", "study", "trade", "degree", "money", "goal"],
        comprehension: [
            "What is Aiden saving up for?",
            "Why does Aiden need to find a job?",
            "What did Aiden's father suggest he study?",
            "Why did Aiden choose to take more classes?",
            "Who did Aiden go to for advice?"
        ]
    },
    89: {
        title: "oo, u /oo/ - Brooklyn's Reading Nook",
        focus: "Learning short 'oo' sound as in 'book', 'look', 'good'",
        reading: `Brooklyn got a new book. For weeks, Brooklyn had been looking for this book in every bookshop. She put it at the top of her list because she was confident that this story would be a good one. Brooklyn loved her reading time on the weekends. Each Saturday, she was able to sit in her reading nook and dive into a good book. Last weekend, she finished a story of a famed football star. This weekend she would be starting Little Red Riding Hood. But this story is not the classic she remembers from her childhood. In that book, Little Red Riding Hood is a small child. This modern story is a twisted tale. Little Red Riding Hood is a grown up when she goes for a walk in the woods. Brooklyn could not wait to pull on her cozy hooded blanket and curl up in her nook with her book.`,
        vocab: ["book", "look", "good", "nook", "took", "cook", "hood", "wood"],
        comprehension: [
            "What was Brooklyn looking for in every bookshop?",
            "What did Brooklyn love to do on weekends?",
            "What story did Brooklyn finish last weekend?",
            "How is the modern version of Little Red Riding Hood different from the classic version?",
            "What does Brooklyn do when she reads a book in her reading nook?"
        ]
    },
    90: {
        title: "oo /ū/ - The Groom is Late!",
        focus: "Learning long 'oo' sound as in 'groom', 'cool', 'smooth'",
        reading: `The flustered groom rushed into the church. He was very late. Not only was he late, but he had not even finished dressing. He was still pulling on his boots. He ran to his best man and said, "I slept in! My alarm did not go off!" "Keep your cool! Better late than never," said the best man. The groom smoothed his shirt as best as he could and finished pulling on his boots. "All set!" said the groom. "Time to see my bride." Just then, booming music started to play, and the church doors swung open. The bride was so graceful as she entered the room, she seemed to be floating. As she reached the groom, she whispered, "Better late than never." The groom blushed and said, "my alarm did not go off!" With a smile, the bride took her groom's hand and said, "Next time I will put the alarm on for you."`,
        vocab: ["groom", "cool", "smooth", "boots", "room", "moon", "soon", "food"],
        comprehension: [
            "Why was the groom late?",
            "Who helped the groom calm down?",
            "How did the bride enter the church?",
            "What did the bride say to the groom when they met?",
            "What did the groom promise the bride?"
        ]
    },
    91: {
        title: "ew, ui, ue /ū/ - Cruise Ship Trip",
        focus: "Learning different spellings of long 'oo' sound: ew, ui, ue",
        reading: `Drew and Marley were thrilled as they walked onto their first cruise ship. They had been packing for this trip for months. Their suitcases were so full they almost did not close. When they got to their cabin, they looked out their window and saw the vast blue sea. It was very pretty! They left their suitcases in the cabin and went to grab a bite to eat by the pool. Yes, the new cruise ship had a pool! How cool! Drew drank apple juice while Marley chewed on some fruit. They watched the crew greeting everyone as they came onto the ship. "This is going to be a fantastic trip!" said Marley. "Yes, I think when we get back on Tuesday, I will feel relaxed and renewed!" Drew said as the ship's horn blew. Honk! Honk! "And off we go!" Marley squealed. It was a dream come true.`,
        vocab: ["Drew", "new", "blue", "true", "crew", "fruit", "juice", "suit"],
        comprehension: [
            "What did Drew and Marley see when they looked out their cabin window?",
            "What did Marley chew on by the pool?",
            "What did Drew and Marley think about their trip?",
            "What sound did the ship's horn make?",
            "When did Drew and Marley think they would feel relaxed and renewed?"
        ]
    },
    92: {
        title: "vowel teams review 2 - Classroom Clean Up",
        focus: "Reviewing various vowel team patterns",
        reading: `Miss Booker had so many things to do. Classes would be starting next week. She wanted the classroom to be perfect for the children's first day! On Tuesday, she needed to clean the floors and closets. They were filled with dust and grime from the summer months. On Thursday, she would need to unpack all the boxes. The boxes contained her books, games, and puzzles. On Friday, she would decorate the door and create a display in the hallway. She also wanted to put up a new welcome banner. Then on the weekend, she was going to plan the cool games and projects they would do during their first week. Miss Booker was so excited for her new class!`,
        vocab: ["clean", "week", "books", "games", "cool", "new", "display", "excited"],
        comprehension: [
            "When would classes be starting?",
            "What did Miss Booker need to clean on Tuesday?",
            "What was in the boxes Miss Booker needed to unpack?",
            "What did Miss Booker want to put up on Friday?",
            "How did Miss Booker feel about her new class?"
        ]
    },
    93: {
        title: "au, aw, augh /aw/ - Trip to the Zoo",
        focus: "Learning 'au', 'aw', and 'augh' sounds as in 'Audrey', 'saw', 'caught'",
        reading: `Audrey and Willow could not wait to see all the animals at the zoo. As they reached the entrance, Audrey paused and asked, "did you bring the tickets?" "Yes! I have them right here," said Willow. The first display they visited was full of birds. "Look at that pretty macaw! Its wings are like a rainbow," exclaimed Audrey. "I see the macaw," responded Willow, "but look at this hawk! It caught a fish in its claws." Willow could have spent hours at the bird display, but Audrey said she wanted to see more animals. The next display contained a lion sleeping on a large lawn. The lion woke up for five minutes, but then yawned and fell back asleep. "He seems to have day and night mixed up," snickered Audrey. "Well, it's not his fault. If I had to hunt for my food, I would want a nap too," Willow commented. Audrey smirked and said, "That reminds me, I am hungry. Can we go hunt for some food at the snack stand?"`,
        vocab: ["Audrey", "saw", "caught", "claws", "lawn", "yawned", "fault", "taught"],
        comprehension: [
            "What did Audrey ask Willow at the zoo entrance?",
            "What did they see at the first display?",
            "What did the hawk catch in its claws?",
            "What was the lion doing on the lawn?",
            "Why did Audrey want to go to the snack stand?"
        ]
    },
    94: {
        title: "ea /ĕ/, a /ŏ/ - Surprise on the Track",
        focus: "Learning alternate sounds for 'ea' and 'a'",
        reading: `"Ready, set, go!" yelled the track coach. The first race of the fourth-grade track meet had begun. Heather had been waiting for this track meet for months. She was ready to win. At first, Heather took the lead. But, as she sprinted to the finish line, she saw some other fourth graders catching up to her. She did not want to give up her lead. She worked on keeping her breath steady as she ran and leaped over the hurdles. Heather was almost to the finish line when, all of a sudden, she saw something white wander onto the track. "A swan!" yelled a child in the stands. A swan wandered onto the track from the swamp up the road. The swan began to waddle to the finish line. Heather crossed the finish line at the same exact time as the swan. "So, who won the race?" asked the class. "It's a tie! Heather and the swan both won!" exclaimed the track coach.`,
        vocab: ["ready", "steady", "breath", "head", "swan", "wander", "swamp", "waddle"],
        comprehension: [
            "What grade were the students in the track meet?",
            "Who took the lead at first?",
            "What animal wandered onto the track?",
            "Where did the swan come from?",
            "Who won the race?"
        ]
    },
    95: {
        title: "oi, oy /oi/ - The Right Choice",
        focus: "Learning 'oi' and 'oy' sounds as in 'choice', 'boy', 'toy'",
        reading: `In February, Boyd and James had a choice to make. Their mother said they could get a new pet, but they had to agree on which pet to get. As the boys entered the pet store, their mother's voice rang in their heads. "Boys, you need to pick a pet that is cute, sweet, and spirited." The boys looked at all the choices of pets. Boyd saw a small kitten. "This kitten is cute," said Boyd. James pointed to a spunky puppy. "This puppy looks sweet," said James. Crash! Just then, the boys heard a big noise. They turned to see a bin of dog toys spilled on the floor. Right in the middle of this mess was a tiny yellow bird. The bird must have gotten free from its cage and flew into the bin. When the yellow bird saw the boys, she joined them and sat in Boyd's hands. "I think we have our new pet," Boyd said. "Yes, she is cute, sweet, and spirited," said James. "And she made the choice for us!"`,
        vocab: ["choice", "Boyd", "boys", "toys", "noise", "point", "join", "voice"],
        comprehension: [
            "What choice did Boyd and James have to make?",
            "What three qualities did their mother want in a pet?",
            "What pets did Boyd and James first consider?",
            "What caused the crash in the pet store?",
            "How did the bird help them make their choice?"
        ]
    },
    98: {
        title: "kn /n/, wr /r/, mb /m/ - Birdwatching",
        focus: "Learning silent letters: kn, wr, mb",
        reading: `With her notebook in hand, Cassie walked into the forest ready to study some birds. She loved birdwatching, and she had a knack for finding birds in new places. As she walked, she wrote down the names of the different birds she saw. She would even sketch a drawing of each bird in her notebook. About one hour into her hike, Cassie knelt to rest and eat a snack. As she ate, large crumbs fell to the ground. Snap! Cassie heard a noise very close to her. When she turned around, she saw a small brown bird pecking at her leftover crumbs. It was a wren! Cassie had never seen a wren in real life, but she knows about them from reading her books. Cassie knows that wrens have short wings and hold their tails upright. Wrens are also known for singing loud, complex songs. This little wren seemed to love Cassie's snack. When all the crumbs were gone, the wren lifted its wings. Cassie watched it fly away into the forest. Cassie was so thrilled with her wren sighting that she sang a long tune all the way home.`,
        vocab: ["knack", "knee", "knife", "write", "wren", "wrong", "thumb", "lamb"],
        comprehension: [
            "What did Cassie love to do?",
            "What did Cassie write in her notebook?",
            "What bird did Cassie see eating her crumbs?",
            "What do wrens look like according to Cassie?",
            "How did Cassie feel about seeing the wren?"
        ]
    },
    99: {
        title: "-s/-es - Trip to the Baseball Park",
        focus: "Learning plural endings -s and -es",
        reading: `The boys and girls of Miss Brown's third grade class are jumping up and down with delight when the buses pull up in front of them. All the third grade classes are going on a trip to see a baseball game today. After the teachers check who is present, the students and teachers make their way onto the buses and sit down. As they drive to the baseball park, the students look out the windows and sing silly songs. Once inside the park, they look at the numbers on the benches to find their seats. The game starts a few minutes later. The students cheer as they watch the home team score the first points. The home team makes some impressive runs, passes, and pitches. As the game is about to end, the classes scream with joy. They see themselves on the big screen! On the ride back home, the students and teachers talk about the thrilling events of the day. They all agree they should take a trip to the baseball park again soon.`,
        vocab: ["boys", "girls", "classes", "buses", "teachers", "students", "benches", "passes"],
        comprehension: [
            "What grade were the students in?",
            "Where were the students going?",
            "What did the students do on the bus ride?",
            "What did the students see on the big screen?",
            "How did the students feel about the trip?"
        ]
    },
    100: {
        title: "-er/-est - Growth Spurt",
        focus: "Learning comparative endings -er and -est",
        reading: `Akeem woke up one morning feeling quite strange. His arms stretched longer than they ever have before. When he stood up, he hit his head on a shelf! He felt like he had a brand new body. When Akeem got dressed, none of his clothes fit. His arms were longer than his shirt sleeves. His shoes were smaller than his feet. Even his longest pants were now too short. What was he going to do? Akeem walked into the kitchen with his too big body in his too small outfit. "Wow," grandma exclaimed, "you had a growth spurt! You got taller overnight! Now you may be the tallest kid in your class!" Akeem's big brother got up from the table and stood next to him. The top of Akeem's head only reached his brother's elbows. "Well, you're still shorter than me," he said with a grin.`,
        vocab: ["longer", "smaller", "shortest", "tallest", "bigger", "taller", "shorter", "fastest"],
        comprehension: [
            "How did Akeem feel when he woke up?",
            "What happened when Akeem tried to get dressed?",
            "What did grandma say about Akeem's growth?",
            "Who was still taller than Akeem?",
            "What is a growth spurt?"
        ]
    },
    101: {
        title: "-ly - Rollercoaster",
        focus: "Learning the -ly suffix",
        reading: `When Kenzer and Sidney got to the front of the line, they finally saw the cars rushing past them. Up close, they seemed a lot faster. As the kids sat in their seats, they double checked that their seatbelts were firmly locked in. Then, they breathed deeply and closed their eyes. The rollercoaster inched up the tracks so slowly it hardly felt like they were moving. When it got to the top, Kenzer timidly peered over the edge. Just when it felt like they got stuck, the car fell quickly. Instantly, they screamed loudly. Kenzer's belly was doing backflips. Sidney's curls were blowing in the wind. Their arms and legs were flailing in the sky. Then, just as quickly as the ride started, it was finished. They sat silently for a moment, hardly understanding what just happened. As Kenzer and Sidney took off their seatbelts, they looked at each other and yelled, "that was awesome!" Then they got back in line to take another ride on the roller coaster.`,
        vocab: ["finally", "firmly", "deeply", "slowly", "timidly", "quickly", "loudly", "silently"],
        comprehension: [
            "What did Kenzer and Sidney see at the front of the line?",
            "How did they make sure they were safe on the ride?",
            "How did the rollercoaster move up the tracks?",
            "How did Kenzer and Sidney feel during the ride?",
            "What did they do after the ride was over?"
        ]
    },
    102: {
        title: "-less, -ful - A Dreadful, Stormy Day",
        focus: "Learning suffixes -less and -ful",
        reading: `Today Hailey was feeling restless. She wanted so badly to go outside and play but there was a huge storm. The wind was blowing powerfully, and the rain was extremely heavy. It was not safe for Hailey to go outside. She was clueless about how to have fun inside and started to become hopeless. As she was searching her room for something to play with, she found an old box hidden deep under her bed. She assumed it was full of useless junk, but when she opened it, she found one of her old games. Hailey lost the game a long time ago and was thankful to find it. At last, she was feeling hopeful. She showed the game to her sister, and they played for countless hours. It was delightful. They didn't even realize the storm had passed. What Hailey assumed would be a pointless day turned out to be delightful!`,
        vocab: ["restless", "powerfully", "clueless", "hopeless", "useless", "thankful", "hopeful", "delightful"],
        comprehension: [
            "How was Hailey feeling at the beginning of the story?",
            "Why couldn't Hailey go outside to play?",
            "What did Hailey find under her bed?",
            "How did Hailey feel when she found her old game?",
            "How did the day turn out for Hailey?"
        ]
    },
    103: {
        title: "un- - Unlucky",
        focus: "Learning the prefix un-",
        reading: `Something very unlucky happened to Lee last week. As he was walking into his classroom, he did not see the puddle on the floor. He slid and fell in front of his entire class. That's not even the worst part! Lee was holding a jar of marbles with the lid unscrewed. When he fell, the marbles flew everywhere. Lee laid on the floor, covered his face, and wanted to cry. But then, all of a sudden, his best friend, Jayvon, sat down next to him. Jayvon uncovered Lee's face and helped him up. "Don't worry," Jayvon said, "people fall all the time." At first, Lee felt uneasy. When he looked around at his classmates, nobody made fun of him for falling. Instead, Lee's classmates began picking up all the marbles that spilled. Some of them even told him about times when mistakes like this happened to them. It turns out, it is not that unusual to slip and fall. "I am thankful to have such nice friends," Lee said.`,
        vocab: ["unlucky", "unscrewed", "uncovered", "uneasy", "unusual", "unfair", "unhappy", "unsafe"],
        comprehension: [
            "What unlucky thing happened to Lee?",
            "What was Lee holding when he fell?",
            "Who helped Lee after he fell?",
            "How did Lee's classmates react to his fall?",
            "What did Lee learn about his friends?"
        ]
    },
    104: {
        title: "pre-, re- - Dinner at Grandma's",
        focus: "Learning prefixes pre- and re-",
        reading: `Every Sunday David and Alexis go to Grandma's house for dinner. This Sunday, they got to help Grandma cook. "Here, put these aprons on," Grandma said as she greeted the kids at the door. David and Alexis helped each other untie and retie the aprons so they fit just right. "First, we must preheat the oven," said Grandma. "Next, we wash the potatoes and use a knife to remove the skin. David, that can be your job." David began cutting the potatoes. "Now we need to boil some water. Alexis, this will be your job. Dump this cup of water into the pot then refill it and add more until the pot is full." Alexis began filling the pot. "Grandma, this potato still has a bit of skin. Should I redo it?" asked David. "No, that is perfect," Grandma responded. As the kids cooked, they retold jokes their friends told them and showed Grandma a preview of the new show they were watching. When the meal was ready, David and Alexis sat down to eat. Grandma got a cake from the fridge and placed it on the table. "I premade this as a surprise for dessert!" she said. David and Alexis can't wait to return to Grandma's next week to cook some more.`,
        vocab: ["retie", "preheat", "remove", "refill", "redo", "retold", "preview", "premade"],
        comprehension: [
            "When do David and Alexis visit Grandma?",
            "What was the first thing Grandma told them to do in the kitchen?",
            "What jobs did David and Alexis have while cooking?",
            "What did the kids do while they cooked?",
            "What surprise did Grandma have for dessert?"
        ]
    },
    105: {
        title: "dis- - Poppy the Gamer",
        focus: "Learning the prefix dis-",
        reading: `Poppy enjoys playing video games. She is so talented that she plays in events against other gamers and wins quite a bit. The only problem is that her video game console is old. She needs a replacement. Her mom disagrees. Mom thinks the old console works just fine. "You don't understand," explained Poppy, "it is so old that it will disqualify me from playing in some events. I am at a huge disadvantage with this console." Mom understood, but the truth was that a new console was just too expensive. Poppy was so disappointed. A few weeks later, Mom had a surprise for Poppy. "What is this?" Poppy asked, looking at a big bag. "Open it and find out," said Mom with a smirk. It was the new console! And a brand-new game. "It was on sale," Mom explained. "At the discounted price, we could afford it. Plus, I told the clerk that you compete, so he threw in this new game for free." Poppy was elated. She gave mom a huge hug and rushed up to her room with the bag. She disconnected her old console and connected the new one. It was amazing! The graphics were so much better, and the new game was more of a challenge. Poppy now had everything she needed to compete with the best players around.`,
        vocab: ["disagrees", "disqualify", "disadvantage", "disappointed", "discounted", "disconnected", "discover", "display"],
        comprehension: [
            "What is Poppy talented at?",
            "What problem did Poppy have with her old console?",
            "Why didn't Mom want to buy a new console at first?",
            "How was Mom able to afford the new console?",
            "How did Poppy feel when she got the new console?"
        ]
    },
    106: {
        title: "affixes review 1 - Words Matter",
        focus: "Reviewing various prefixes and suffixes",
        reading: `It is important to remember that words matter. The words we say can impact how we feel and how we make other people feel. Kind words are powerful. We are more likely to get what we need when we ask nicely. We can also use kind words to express our feelings and share what we are thankful for. Think of a time someone gave you a compliment. It probably made you feel cheerful. Unkind words are powerful too. They can be deeply painful and disrespectful. Has anyone ever said something unkind to you? It probably made you feel dreadful. Nobody is flawless, we all make mistakes. If we say something hurtful, we can stop, reflect, and retry. Hopefully, we can all think deeply about the words we say to make everyone's day a bit more delightful.`,
        vocab: ["powerful", "thankful", "cheerful", "painful", "disrespectful", "dreadful", "flawless", "delightful"],
        comprehension: [
            "Why do words matter?",
            "What can kind words help us do?",
            "How do compliments make people feel?",
            "What can unkind words do to people?",
            "What should we do if we say something hurtful?"
        ]
    },
    107: {
        title: "doubling rule –ed, -ing - The Busy Day",
        focus: "Learning when to double consonants before adding -ed and -ing",
        reading: `When Edwin got home from work, he dropped his bag on the floor and plopped on the couch. What a busy day I had," he sighed. "I am exhausted." Edwin's roommate walked in. "What made your day so busy?" he asked. Edwin explained. "It started this morning when I dropped off some letters at the post office. The line was so long that I ended up running late for work. Then, at work, I had so many meetings. It felt like they were never going to end. I planned to come home for lunch, but I was so busy I skipped that trip. I grabbed a sandwich and a drink from the diner on the corner. As I was jogging back to the office, I tripped and dropped my drink. But I was too busy to go back and get a new one. When my day was finally over, I hopped in my car and drove home." "What are you planning to do this evening?" Edwin's roommate asked. "Nothing!" Edwin responded, "I will be sitting right here on this couch, resting."`,
        vocab: ["dropped", "plopped", "running", "planned", "skipped", "grabbed", "jogging", "tripped"],
        comprehension: [
            "How did Edwin feel when he got home from work?",
            "What made Edwin late for work?",
            "Why didn't Edwin go home for lunch?",
            "What happened when Edwin was jogging back to the office?",
            "What did Edwin plan to do in the evening?"
        ]
    },
    108: {
        title: "doubling rule –er, -est - The Hottest Day",
        focus: "Learning when to double consonants before adding -er and -est",
        reading: `One August day, Tyler went outside to play tag with his friends. The sun was high in the sky. It felt like the hottest day of the year. As Tyler was running around, his face got redder and redder and he felt hotter and hotter. "It's too hot outside to play tag," Tyler called to his friends, "let's go swimming instead." Tyler and his friends hopped on their bikes and rode to the pool. At the pool, they had a contest to see who could make the biggest splash in the water. Tyler made a pretty big splash, but his friends made bigger ones. The friends had lots of fun at the pool. The saddest part of the day was when they had to stop playing and go back home.`,
        vocab: ["hottest", "redder", "hotter", "bigger", "biggest", "saddest", "madder", "fatter"],
        comprehension: [
            "What was the weather like on this August day?",
            "What happened to Tyler as he was running around?",
            "What did Tyler suggest they do instead of playing tag?",
            "What contest did they have at the pool?",
            "What was the saddest part of the day?"
        ]
    },
    109: {
        title: "drop -e rule - The Baker",
        focus: "Learning when to drop the silent 'e' before adding suffixes",
        reading: `Rashawn is a world class baker. He has been baking since he was a little boy. Every day you can find him dancing around the kitchen while making yummy treats. He also loves trading tips with other bakers about how to make their dishes even better. One day, Rashawn's friend, Payton, came over to visit. Payton was hoping to taste some of Rashawn's newest treats. "You're right on time!" Rashawn called. "I was just taking a fresh pie out of the oven." He cut two slices of pie and handed the larger slice to Payton. "I am sure you're going to love it," Rashawn said smiling. "Yuck!" Payton yelled as she tasted the pie. "What do you mean, yuck?" asked Rashawn, his smile fading, "You don't like it?" "Just joking!" Payton said with a grin. "This is the best pie I have ever tasted!" "Oh good," Rashawn sighed as he sliced the rest of the pie up. "But next time, it would be nicer to say you liked it from the start."`,
        vocab: ["baking", "dancing", "making", "trading", "taking", "smiling", "fading", "tasted"],
        comprehension: [
            "What is Rashawn's profession?",
            "How long has Rashawn been baking?",
            "What does Rashawn love to do with other bakers?",
            "What did Payton say when she first tasted the pie?",
            "How did Payton really feel about the pie?"
        ]
    },
    110: {
        title: "-y to i rule - Puppies",
        focus: "Learning when to change 'y' to 'i' before adding suffixes",
        reading: `Violet loves helping animals. Her favorite animals to look after are puppies. Violet thinks puppies are the best because they are so cute and cuddly. The way they run around and play always makes her laugh. But looking after puppies isn't always easy. Puppies need a lot of help. The tiniest puppies need to be fed constantly. It seems like their little bellies are never full. When a puppy cries, Violet tries her best to find out what they need. When the puppies need a bath, Violet scrubs them clean then dries them off. When the puppies are sleepy, Violet lays them on the fluffiest blankets for a nap. When the puppies need to go potty, Violet hurries to get them outside before they make a mess. Most of the time, the puppies just want their tummies rubbed, which Violet is perfectly happy to do for them.`,
        vocab: ["puppies", "tiniest", "bellies", "cries", "tries", "dries", "fluffiest", "hurries"],
        comprehension: [
            "What animals does Violet love to help?",
            "Why does Violet think puppies are the best?",
            "What do the tiniest puppies need?",
            "What does Violet do when puppies need a bath?",
            "What do most puppies want most of the time?"
        ]
    },
    111: {
        title: "-ar, -or /er/ - A Pet Lizard",
        focus: "Learning when 'ar' and 'or' make the /er/ sound",
        reading: `Have you ever considered getting a pet lizard? They may seem like an unusual choice, but they can be lovely pets. Lizards are reptiles. They can be big or small and many different colors. You can create a nice habitat for your lizard to live in. Start with a big cage so your lizard has room to roam. You will also need some food for your lizard. Lizards eat bugs and worms and plants. Some even like to eat flowers. Perhaps they like the flavor of the nectar inside the flowers. Unlike dogs and cats, lizards do not need collars and do not need to be taken on walks. Just remember, if they ever get sick, take them to a doctor who can help them get better. So, what do you think? Would you want to have a pet lizard?`,
        vocab: ["lizard", "colors", "flavor", "nectar", "collars", "doctor", "better", "consider"],
        comprehension: [
            "What type of animals are lizards?",
            "What do lizards eat?",
            "What kind of habitat do lizards need?",
            "How are lizards different from dogs and cats?",
            "What should you do if your lizard gets sick?"
        ]
    },
    114: {
        title: "alternate /ā/ (ei, ey, eigh, aigh, ea) - Greyson's Neighborhood",
        focus: "Learning different spellings of the long 'a' sound",
        reading: `Greyson lives in a beige house on the corner of Eighth Street and Great Lake Road. He has lived there for eighteen years. Greyson loves his neighborhood because he has great neighbors. Any time he passes someone on his street they always wave and say hey. Greyson's next-door neighbor is Stewart. Stewart loves to cook and has a huge grill in his backyard. Every Friday, Stewart hosts a dinner party for Greyson and some other neighbors. Last Friday, Stewart grilled steak and corn. It was quite tasty! Greyson's neighbors across the way also came by to say hello. They brought a tray of cupcakes to share. Greyson is grateful to live in a great place with friendly people who make each day feel like a celebration.`,
        vocab: ["beige", "neighbor", "eighteen", "great", "hey", "Friday", "steak", "grill"],
        comprehension: [
            "Where does Greyson live?",
            "How long has Greyson lived in his house?",
            "Who is Greyson's next-door neighbor?",
            "What does Stewart do on Fridays?",
            "What did the neighbors across the way bring?"
        ]
    }
};

let currentLesson = null;
let currentSection = 'focus';
let gameState = {
    flippedCards: [],
    matchedPairs: 0,
    attempts: 0,
    gameCards: []
};

// Initialize the application
function init() {
    generateLessonButtons();
    if (Object.keys(lessons).length > 0) {
        selectLesson(Object.keys(lessons)[0]);
    }
}

// Generate lesson selection buttons
function generateLessonButtons() {
    const container = document.getElementById('lessonButtons');
    container.innerHTML = '';
    
    Object.keys(lessons).forEach(lessonNum => {
        const button = document.createElement('button');
        button.className = 'lesson-btn';
        button.textContent = `Lesson ${lessonNum}`;
        button.onclick = () => selectLesson(lessonNum, button);
        container.appendChild(button);
    });
}

// Select and display a lesson
function selectLesson(lessonNum, selectedBtn) {
    currentLesson = lessonNum;
    currentSection = 'focus';
    
    // Update active button
    document.querySelectorAll('.lesson-btn').forEach(btn => btn.classList.remove('active'));
    if (selectedBtn) {
        selectedBtn.classList.add('active');
    } else {
        const buttons = Array.from(document.querySelectorAll('.lesson-btn'));
        const match = buttons.find(b => b.textContent.trim() === `Lesson ${lessonNum}`);
        if (match) match.classList.add('active');
    }
    
    generateLessonContent();
}

// Generate the lesson content structure
function generateLessonContent() {
    const lesson = lessons[currentLesson];
    const container = document.getElementById('lessonContent');
    
    container.innerHTML = `
        <div class="slide-container active">
            <div class="slide-header">
                <h2 class="slide-title">Lesson ${currentLesson}</h2>
                <p class="slide-subtitle">${lesson.title}</p>
            </div>
            
            <div class="navigation">
                <button class="nav-btn" onclick="showSection('focus')" id="focusBtn">Lesson Focus</button>
                <button class="nav-btn" onclick="showSection('reading')" id="readingBtn">Reading Practice</button>
                <button class="nav-btn" onclick="showSection('comprehension')" id="comprehensionBtn">Comprehension</button>
                <button class="nav-btn" onclick="showSection('game')" id="gameBtn">Memory Game</button>
            </div>
            
            <div id="focusSection" class="content-section active">
                <h3>Lesson Focus</h3>
                <div class="reading-text">
                    <p><strong>Focus:</strong> ${lesson.focus}</p>
                    <p><strong>Key Vocabulary:</strong> ${lesson.vocab.join(', ')}</p>
                </div>
            </div>
            
            <div id="readingSection" class="content-section">
                <h3>Reading Practice</h3>
                <div class="reading-text">
                    ${lesson.reading}
                </div>
            </div>
            
            <div id="comprehensionSection" class="content-section">
                <h3>Comprehension Questions</h3>
                <div class="comprehension-section">
                    <div class="comprehension-reading">
                        <h4>📖 Reading Passage</h4>
                        <div class="reading-passage">
                            ${lesson.reading}
                        </div>
                    </div>
                    <div class="comprehension-questions">
                        <h4>❓ Answer These Questions</h4>
                        ${lesson.comprehension.map((q, i) => `
                            <div class="question">
                                <strong>${i + 1}.</strong> ${q}
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
            
            <div id="gameSection" class="content-section">
                <h3>Memory Card Game</h3>
                <div class="memory-game">
                    <p>Match the vocabulary words! Each card has a number - click any numbered card to flip it and find matching pairs.</p>
                    <div class="game-stats">
                        <span>Attempts: <span id="attempts">0</span></span> | 
                        <span>Matches: <span id="matches">0</span></span>
                    </div>
                    <div class="game-grid" id="gameGrid">
                        <!-- Game cards will be generated here -->
                    </div>
                    <button class="reset-btn" onclick="resetGame()">Reset Game</button>
                </div>
            </div>
        </div>
    `;
    
    updateNavigation();
    initializeGame();
}

// Show different sections of the lesson
function showSection(section) {
    currentSection = section;
    
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(sec => sec.classList.remove('active'));
    
    // Show selected section
    document.getElementById(section + 'Section').classList.add('active');
    
    updateNavigation();
    
    if (section === 'game') {
        resetGame();
    }
}

// Update navigation button states
function updateNavigation() {
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(currentSection + 'Btn').classList.add('active');
}

// Initialize the memory game
function initializeGame() {
    const lesson = lessons[currentLesson];
    const vocab = lesson.vocab.slice(0, 8); // Use first 8 words
    
    // Create pairs of cards
    gameState.gameCards = [...vocab, ...vocab].map((word, index) => ({
        id: index,
        word: word,
        flipped: false,
        matched: false
    }));
    
    // Shuffle the cards
    shuffleArray(gameState.gameCards);
    
    resetGameState();
    renderGame();
}

// Reset game state
function resetGameState() {
    gameState.flippedCards = [];
    gameState.matchedPairs = 0;
    gameState.attempts = 0;
    gameState.gameCards.forEach(card => {
        card.flipped = false;
        card.matched = false;
    });
}

// Reset and restart the game
function resetGame() {
    resetGameState();
    shuffleArray(gameState.gameCards);
    renderGame();
    updateGameStats();
}

// Render the game grid with numbered cards
function renderGame() {
    const grid = document.getElementById('gameGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    gameState.gameCards.forEach((card, index) => {
        const cardElement = document.createElement('button');
        cardElement.className = 'card';
        cardElement.onclick = () => flipCard(card.id);
        
        if (card.flipped || card.matched) {
            cardElement.innerHTML = `<div class="card-content">${card.word}</div>`;
            cardElement.classList.add('flipped');
        } else {
            cardElement.innerHTML = `<div class="card-number">${index + 1}</div><div class="card-question">?</div>`;
        }
        
        if (card.matched) {
            cardElement.classList.add('matched');
            cardElement.disabled = true;
        }
        
        grid.appendChild(cardElement);
    });
}

// Handle card flip
function flipCard(cardId) {
    const card = gameState.gameCards.find(c => c.id === cardId);
    
    if (card.flipped || card.matched || gameState.flippedCards.length >= 2) {
        return;
    }
    
    card.flipped = true;
    gameState.flippedCards.push(card);
    
    renderGame();
    
    if (gameState.flippedCards.length === 2) {
        gameState.attempts++;
        updateGameStats();
        
        setTimeout(() => {
            checkMatch();
        }, 1000);
    }
}

// Check if flipped cards match
function checkMatch() {
    const [card1, card2] = gameState.flippedCards;
    
    if (card1.word === card2.word) {
        // Match found
        card1.matched = true;
        card2.matched = true;
        gameState.matchedPairs++;
        
        if (gameState.matchedPairs === gameState.gameCards.length / 2) {
            setTimeout(() => {
                alert(`Congratulations! You completed the game in ${gameState.attempts} attempts!`);
            }, 500);
        }
    } else {
        // No match
        card1.flipped = false;
        card2.flipped = false;
    }
    
    gameState.flippedCards = [];
    renderGame();
    updateGameStats();
}

// Update game statistics display
function updateGameStats() {
    const attemptsEl = document.getElementById('attempts');
    const matchesEl = document.getElementById('matches');
    
    if (attemptsEl) attemptsEl.textContent = gameState.attempts;
    if (matchesEl) matchesEl.textContent = gameState.matchedPairs;
}

// Utility function to shuffle array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Initialize the app when page loads
document.addEventListener('DOMContentLoaded', init);
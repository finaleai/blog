---
title: "AI from Scratch: Extended Edition"
pubDate: "2026-12-16"
section: "notes"
tocDepth: 2
category: "Study notes"
tags: ["AI", "Machine learning", "Deep learning", "Python"]
description: "Why does a model predict eight minutes for a two-kilometer bike ride? Follow that prediction through 37 chapters of worked examples, Python labs and exercises, then build and test a campus assistant."
cover: "/images/cover-roxy.webp"
coverAlt: "A small robot at a computer under the stars"
---

**From one prediction to an intelligent system you can test**

A self-study textbook for undergraduates · November 2026

Why does a model predict eight minutes for a two-kilometer ride? Why does an assistant pick out the words “East Gate” from a notice? How many steps between those two predictions can we write down, calculate and check?

This book begins with those three questions. Chapters 1–16 build intuition from the ground up. In chapters 17–37 you’ll derive formulas, interpret program output and use counterexamples to find the limits of each method.

[Download the Python lab notebook for chapters 16–37 (.ipynb)](/en/downloads/ai-from-scratch.ipynb)

## Reading Map · Foundations

This book is suitable for those who are new to AI. If you have read the initial version, you can proceed to the advanced sections starting from Chapter 17. If you encounter any unfamiliar terms, you can refer to their definitions in individual chapters.

- [01 What question should the machine answer?](#01-what-question-should-the-machine-answer)
- [02 How computers represent text, photos and tables](#02-how-computers-represent-text-photos-and-tables)
- [03 How a model learns from a wrong guess](#03-how-a-model-learns-from-a-wrong-guess)
- [04 How the same data can lead to different rules](#04-how-the-same-data-can-lead-to-different-rules)
- [05 How neural networks learn nonlinear rules](#05-how-neural-networks-learn-nonlinear-rules)
- [06 Probability and evaluation in ten emails](#06-probability-and-evaluation-in-ten-emails)
- [07 How machines see edges and hear speech](#07-how-machines-see-edges-and-hear-speech)
- [08 From word counts to next-token prediction](#08-from-word-counts-to-next-token-prediction)
- [09 How attention brings context into a word](#09-how-attention-brings-context-into-a-word)
- [10 Training and deploying a chat assistant](#10-training-and-deploying-a-chat-assistant)
- [11 Generating an image from noise versus continuing a text](#11-generating-an-image-from-noise-versus-continuing-a-text)
- [12 When one choice changes the next](#12-when-one-choice-changes-the-next)
- [13 Connecting a language model to documents, tools and memory](#13-connecting-a-language-model-to-documents-tools-and-memory)
- [14 Updating beliefs with evidence under uncertainty](#14-updating-beliefs-with-evidence-under-uncertainty)
- [15 Choosing a technical approach for an application](#15-choosing-a-technical-approach-for-an-application)
- [16 Final lab: train and diagnose a system](#16-final-lab-train-and-diagnose-a-system)

### Three ways of reading

If you want to understand how training works, start by reading Chapters 2, 3, and 5. Then move on to Chapters 17–21. If you want to understand how the chat assistant works, read Chapters 8–10 and 13 first. After that, proceed to Chapters 26–30 and 33. If you want to complete an application project, follow the instructions in Chapters 6, 12–16, and then move on to Chapters 32–37.

## Reading Map · Representation and Learning

Each topic is organized around three main sections: principles, calculations, and practical exercises. All the experiments require the use of the standard Python 3 library. You can run the experiments directly using the notebook provided in the book, and then compare the results with the actual outputs mentioned in the book.

- [17 Matrices and backpropagation · How does one set of weights receive errors from many examples?](#17-matrices-and-backpropagation)
- [18 Least squares and ridge regression · Why do two similar features make the coefficients hard to interpret?](#18-least-squares-and-ridge-regression)
- [19 Cross-entropy, entropy and perplexity · Why does a confident mistake hurt a language model so much?](#19-cross-entropy-entropy-and-perplexity)
- [20 The stability range of gradient descent · Why does the loss sometimes oscillate and sometimes keep growing?](#20-the-stability-range-of-gradient-descent)
- [21 Probability calibration and decision costs · How do classifier scores become decisions?](#21-probability-calibration-and-decision-costs)
- [22 Decision trees and ensemble error · When can a vote improve on mediocre predictors?](#22-decision-trees-and-ensemble-error)
- [23 Principal components and low-dimensional representations · Which direction should we keep when compressing two sensor readings into one number?](#23-principal-components-and-low-dimensional-representations)
- [24 Convolution, stride and receptive fields · How much of the input does a deep layer see?](#24-convolution-stride-and-receptive-fields)
- [25 Contrastive learning and image-text retrieval · Can you find an image with a sentence and no fixed categories?](#25-contrastive-learning-and-image-text-retrieval)
- [26 Tokenization and autoregressive count models · Can a few lines of text teach a model to predict the next item?](#26-tokenization-and-autoregressive-count-models)

### How to read numbers during experiments

First, write down the direction in which the output will move after changing one of the parameters. Then, run the program. If the result is contrary to what you expect, reduce the number of samples used, and break down the intermediate values according to the example provided.

## Reading Map · Generation and Systems

Each topic is organized around three main sections: principles, calculations, and practical exercises. All the experiments require the use of the standard Python 3 library. You can run the experiments directly using the notebook provided in the book, and then compare the results with the actual outputs mentioned in the book.

- [27 From masks to causal attention · How do we keep the model from peeking ahead during training?](#27-from-masks-to-causal-attention)
- [28 The KV cache and inference memory · Why can long conversations exhaust GPU memory even when the weights fit?](#28-the-kv-cache-and-inference-memory)
- [29 Low-rank adaptation and parameter-efficient fine-tuning · How can a few trainable parameters change a large matrix?](#29-low-rank-adaptation-and-parameter-efficient-fine-tuning)
- [30 Preference learning and DPO · How can a model learn when we only know which answer is better?](#30-preference-learning-and-dpo)
- [31 Noise schedules in diffusion · What determines how hard a denoising exercise is?](#31-noise-schedules-in-diffusion)
- [32 Bayesian diagnosis and dependent evidence · When two warning lights turn red, how many times should the evidence count?](#32-bayesian-diagnosis-and-dependent-evidence)
- [33 Retrieval ranking and end-to-end accuracy · Did the assistant fail to find the evidence or misread it?](#33-retrieval-ranking-and-end-to-end-accuracy)
- [34 Reinforcement learning and Bellman updates · How do delayed rewards affect earlier decisions?](#34-reinforcement-learning-and-bellman-updates)
- [35 A* search and heuristics · Can we explore fewer branches and still know the path is shortest?](#35-a-search-and-heuristics)
- [36 Quantization, error and deployment costs · How far can a prediction drift when floats become integers?](#36-quantization-error-and-deployment-costs)
- [37 Capstone: a campus assistant you can test · What can go wrong between a question and the final answer?](#37-capstone-a-campus-assistant-you-can-test)

### Attached at the end of the book

The answers to the basic quiz questions, a quick reference guide to key terms, along with both sets of original documents, are all included at the end of the book.

## 01 What question should the machine answer?

The bike station manager asks, “Should we bring in more bikes tomorrow?” A program needs a more precise task. Every morning at 7:00, use the information available then to predict how many bikes people will borrow between 7:00 and 8:00. Now we know what to record, when to issue the forecast and when to check it.
### Samples, features, labels, models
One morning at one station is a sample. Features are what we know when making the decision, such as the temperature at 7:00, whether classes are in session and yesterday’s rentals over the same hour. The label is the actual rental count we tally after 8:00. That’s what we want to predict. A model maps features to outputs. An algorithm is a sequence of steps for performing a calculation, such as finding the model parameters.
> The same records support three questions. Predicting how many bikes people will rent is regression because the output is a number. Predicting whether bikes will run out is classification because the output is a category. Deciding where to send a truck is a decision problem because the action changes what happens next.
### Artificial intelligence, machine learning, and deep learning
Artificial Intelligence (AI) involves researching ways to enable machines to perform tasks such as perception, reasoning, planning, and learning. Writing programs to find the shortest path between two buildings is also a way to implement AI tasks. Machine Learning (ML) allows models to adjust their rules based on examples. Deep Learning (DL), on the other hand, uses multiple layers of learnable transformations to construct representations of problems from raw inputs. The scope of these three fields gradually narrows down.
### A fair starting point
Start with a cheap, transparent baseline. Predict the actual count for the same weekday last week. If a complex model keeps failing on holidays, the manager may prefer the baseline. Check what the label means, too. If the station runs out of bikes at 7:30, the rental log tells us how many people got a bike. We still don’t know how many tried and failed.
> Self-test 1. When predicting rentals between 7:00 and 8:00, can we use the number of free docks at 7:45 as a feature? Explain and propose an alternative.

## 02 How computers represent text, photos and tables

### The shape of numbers also conveys messages
A value of 2 is a scalar. A cycling record can be represented as [2, 1], where the first element represents the number of kilometers, and the second element represents whether there were uphill sections (1 for uphill sections). This forms a vector. If ten such records are arranged in ten rows and two columns, then they form a matrix. By arranging them in multiple directions, higher-order tensors can be created. For example, eight color images of 32×32 pixels can be arranged into a tensor with the shape [8, 32, 32, 3]. The last dimension would then contain information about the brightness of red, green, and blue colors respectively.
### Performing a weighted summation by hand
Suppose each kilometer takes 3 minutes, climbing a hill adds 2 minutes and picking up the bike always takes 1 minute. Give the features [2, 1] the weights [3, 2]. Multiply corresponding entries and sum them. This gives 2 × 3 + 1 × 2 = 8, the dot product. Add a bias of 1 for a predicted ride time of 9 minutes. Weights determine how inputs affect the output. A bias allows a nonzero prediction even when all inputs are zero.
> Arrange a batch of records into a matrix X. Multiply each record by a corresponding weight vector w. Each element of Xw represents the dot product of the corresponding record with the weight vector. The notation simplifies the writing process, but what actually gets done is a series of multiplications and additions.
### The choice of encoding will determine what the model can learn
Encoding East, South and West Gate as 1, 2 and 3 may lead a model to treat the distance between IDs as meaningful. One-hot encoding gives each gate a column, so South Gate becomes [0, 1, 0]. Another option is to assign each gate a short, learnable vector called an embedding. Training can bring gates with similar traffic patterns closer together along dimensions that matter for the task.
The temperature is measured in degrees Celsius, and distances are measured in meters. The numerical scales can vary greatly. Standardization involves subtracting the mean of the training set and then dividing by the standard deviation of the training set. For example, if the mean is 20 and the standard deviation is 5, then 30 degrees would be equivalent to 2 in the standardized scale. These two values are used during validation and actual use. The text also needs to be encoded: the tokenizer breaks down the string into tokens, and each token is assigned a numerical identifier. The number of identifiers used to access the embedding table depends on the tokenizer used.
> Self-test 2: A batch of 10 4×4 grayscale images. Each pixel stores a value representing brightness. How many values are there in total? If we arrange these images in a row, what further spatial relationships need to be considered by the model itself?

## 03 How a model learns from a wrong guess

To observe the learning process independently, we will only keep the variable x. For now, let’s set the bias to zero, so that the model can predict ŷ = wx. ŷ represents the predicted value, while y represents the actual measured value. Here, we have a record: it takes 8 minutes to ride 2 kilometers. Let’s assume that w = 2 minutes/km.
### Step 1: Forward calculation and loss estimation
Substituting in, we get ŷ = 2×2 = 4. The error ŷ－y = -4. Since the errors can be both positive and negative, averaging them will cancel each other out. Taking the square of the individual losses L = (ŷ－y)²/2, we get 8. Squaring the errors makes the larger ones bear a higher cost; dividing by 2 simply makes the next step easier to calculate. For multiple samples, averaging is usually used. The loss function converts the "how wrong the prediction is" into a numerical value that can be optimized.
### Step two: Determine which direction we should make the changes in
Changing w from 2 to 2.01 results in a predicted value of 4.02, with a loss of 7.9202. The change in local loss for each additional unit of w is approximately (7.9202 – 8) / 0.01 = -7.98. As the increment step becomes smaller and smaller, the slope at this point, i.e., the derivative, equals -8. The negative sign indicates that as we move to the right, the loss will first decrease.
### Step 3: Make small updates, and calculate again
In this model, the slope is equal to (ŷ - y) × x. The error term comes from the squared loss; multiplying by x is because every small change in w causes the prediction to change by x times its original value. With a learning rate of 0.1, the weights are updated according to the formula “new weight = old weight - learning rate × slope”. As a result, w becomes 2.8. After another forward calculation, the prediction is 5.6, and the loss is 2.88. You have just performed one step of gradient descent.
> During training, the loss is calculated using known answers, and the parameters are updated accordingly. During inference, the new distance is provided to a fixed set of parameters, and the prediction can be returned. Using w=2.8 to predict a distance of 3 kilometers results in a time of 8.4 minutes. Therefore, there is no need to know the actual cycling result in order to answer this new question.
### How can multiple records be combined together?
When optimizing many parameters simultaneously, the partial derivatives of each parameter form a gradient. Each time a small batch of samples is taken, their gradients are averaged before updating the parameters. This process is called mini-batch gradient descent. Traversing the entire training set once is considered one iteration (epoch). Parameters such as the learning rate and batch size are set by the trainer and are referred to as hyperparameters. The reduction in the loss of a single sample only proves that this step is more suitable for that particular sample; independent data testing is also necessary to verify this.
> Self-test 3: Starting from w=2 again, if the learning rate is changed to 0.6, what will be the new weights and loss? This helps to determine the cost of making large updates.

## 04 How the same data can lead to different rules

### How does a tree make decisions?
There are four days' worth of records, which are recorded as follows: whether classes were held, whether it rained, and how busy it was with bike rentals. The records are organized like this: (Yes, No, Yes), (Yes, Yes, Yes), (No, No, No), (No, Yes, No). In the decision tree, a question needs to be chosen at each node to determine which group the data belongs to. If we consider rainy days, each group consists of one busy and one idle situation. If we consider whether classes were held, then each group only has one possible outcome. Therefore, at the root node, we choose “whether classes were held”. By following the branches until we reach the leaf node, we can obtain the prediction.
The classification tree uses the Gini impurity measure to determine the degree of overlap within groups. When both categories have a population of half each, the value is 1 – 0.5² – 0.5² = 0.5; when all samples belong to one category, the value is 0. The candidate partitions are weighted based on the number of members in each subgroup, and those splits that can reduce impurity levels are selected. Even when the training dataset contains only four days of data, this rule still needs to be tested under new conditions such as exam periods and holidays.
### From a single tree to a whole forest
Let the trees continue to split, so that even a special number assigned to a certain day might be remembered. Limiting the depth is a kind of constraint. Random forests allow different trees to access different resampling records, consider random feature subsets during splitting, and ultimately vote or average their results. Gradient boosting trees, on the other hand, incrementally add trees, with later trees correcting existing predictions. Under squared loss, this correction can be understood as fitting the residual of “actual measurement minus prediction”.
### What can be learned when there are no tags?
Group the stations into clusters based on their daily bike rental requests. For simplicity in calculations, we only consider the values 2, 4, 10, and 12. Initially, K-means assigns two centers, 2 and 10. Each number is assigned to the nearest center, resulting in clusters {2,4} and {10,12}. The centers are updated to their average values, which become 3 and 11. This process is repeated again; the assignment remains unchanged until the algorithm stops. This is an unsupervised learning approach, and the resulting clusters represent clusters formed based on certain distances between stations. To interpret these clusters as “residential areas,” we need to verify the addresses associated with each station.
> How to choose a model? When there are few structured features and it’s necessary to have clear explanations for those features, linear models or shallow tree structures can be used as starting points. If each sample represents an entire image, it’s difficult to manually list all useful features. In such cases, the multi-layer models discussed in the next chapter can be utilized.
> Self-test 4: If we multiply the station IDs by ten thousand, and then cluster them using Euclidean distance based on the number of bikes borrowed from each station, which groups will likely reflect the actual numbers of stations?

## 05 How neural networks learn nonlinear rules

In the first few minutes, a bicycle may spend most of its time unlocking and moving out of the school grounds. The time spent after traveling longer distances follows a different pattern. It’s difficult to describe this change using a single slope function. We can introduce an intermediate value h = max(0, x – 2) to account for this difference. For the first two kilometers, h remains zero. After that, h increases as the distance increases. The function max(0, z) is called a Rectified Linear Unit (ReLU), which serves as an activation function.
### Create a hidden layer
Let’s take the predicted value ŷ = 2x + h. Substituting x = 1, 2, 3, 4, we get values of 2, 4, 7, 10. The curve makes a turning point at x = 2. The hidden layers consist of a set of intermediate calculation units, each capable of learning different turning points; these turning points are then combined in later layers. If each layer uses only multiplication operations with weights and bias terms, two consecutive layers can still be combined into a single linear transformation plus bias terms. Only with non-linear functions does such a bending behavior become possible.
### Calculate backwards along the computational graph
Another minimum network is chosen as h = ReLU(ax), and ŷ = bh. Let a = 1, b = 3, x = 2, and the measured value of y is 8. Following this process, ax = 2, h = 2, ŷ = 6, and the semi-square loss is 2. Now, we need to determine how each parameter should be adjusted.
> At ŷ = 6, the slope of the loss with respect to the prediction is 6 - 8 = -2. If b moves slightly, the prediction will move h = 2 times. Therefore, the slope of the loss with respect to b is -4. If h moves slightly, the prediction will move b = 3 times. Therefore, the slope of the loss with respect to h is -6.
If the number inputted is positive, the local slope is 1. If a moves slightly, ax will move x times. Therefore, the slope of the loss with respect to a is -6×1×2 = -12. Multiplying the local slopes along the path is called the chain rule; efficiently computing these gradients in reverse order is called backpropagation. If one parameter affects multiple paths, the contributions from each path should be added together.
### After backpropagation, there is one more step to take
Using the gradient obtained from the previous forward calculation, with a learning rate of 0.01, we update the values of a to 1.12 and b to 3.04. The new prediction is 3.04 × 2.24 = 6.8096. Backpropagation is responsible for calculating the gradient, while the optimizer is responsible for performing the updates. Automatic differentiation software records the computational relationships, and applies these rules to thousands of calculations.
> Self-test 5: If ax is less than zero, what will be the output of ReLU and the local slope? Will the value of a be updated along this path as well?

## 06 Probability and evaluation in ten emails

### How can fractions be converted into probabilities?
The classifier can first calculate a real number score z, and then use the sigmoid function p = 1/(1+exp(-z)) to transform this score into values between 0 and 1. The exp function represents an exponential function with base approximately 2.718. When z is zero, p equals 0.5; as z increases, p approaches 1. This type of binary classifier, where a linear scoring mechanism is followed by a sigmoid function, is known as logistic regression. By setting a threshold of 0.7, emails with a p value of at least 0.7 are identified as spam emails.
The cross-entropy loss measures how much probability the model assigns to the correct category. The loss for a single record is -ln(prior probability of the correct category), where ln is the natural logarithm. If the probability of the true category is 0.9, the loss is approximately 0.105; if it is only 0.1, the loss is approximately 2.303. Making a wrong guess will incur a greater cost. The question of probability calibration is: among many emails with a predicted probability of 0.8, does the actual proportion of spam emails approach 80%?
### Four squares are more useful than one fraction
Out of the ten emails, four were spam emails. The model successfully identified and blocked five emails; three of them were indeed spam emails, while two were legitimate emails. If we consider the spam emails as belonging to the positive class, then the true positives (TP) would be 3, false positives (FP) would be 2, false negatives (FN) would be 1, and true negatives (TN) would be 4. These values form the confusion matrix.
> Accuracy = Number of correctly intercepted emails / Total number of emails intercepted = 7/10. Precision = Number of correct predictions / Total number of emails predicted to be spam = 3/5. This means the system is quite accurate at identifying spam emails. Recall = Number of correct emails identified / Total number of emails that were actually considered spam = 3/4. This indicates that the system captures a certain proportion of spam emails. Increasing the threshold will reduce or maintain the number of false positives, but it may also lead to the omission of more legitimate emails.
### How can we determine whether the model is suitable for use tomorrow?
The training set is used to adjust parameters; the validation set is used to select the model, thresholds, and hyperparameters. The test set can be left until the plan is finalized for evaluation. If copies of the same email are distributed across three sets, the results will be inflated, which is called data leakage. Predicting future times by dividing them into time segments makes it closer to the actual deployment phase. If the training loss continues to decrease while the validation loss increases, it is a typical sign of overfitting. The complexity of the model can be reduced, training can be stopped early using the validation set, or more independent samples can be collected.
When making predictions, it’s important to use units that are appropriate for the numerical values involved. For example, if the predicted travel time is 5 or 9 minutes, but the actual time is 7 or 8 minutes, then the average absolute error would be (2+1)/2 = 1.5 minutes. The unit remains minutes, allowing managers to easily determine whether this deviation is acceptable.
> Self-test 6: If out of a thousand emails, only ten are considered spam, what would be the accuracy rate for classifying all emails as “normal”? What would be the recall rate for spam emails? And what would be the denominator in calculating the accuracy rate?

## 07 How machines see edges and hear speech

### Move the same ruler across a small diagram
When a row of pixels is written as [1, 1, 4, 4], if the window [-1, 1] is moved from left to right, the weighted sum of the two adjacent pixels will result in [0, 3, 0]. The response at the middle is relatively strong, as the lightness changes abruptly there. If the edge moves to the right, the strong response also shifts accordingly. Convolutional Neural Networks (CNNs) use many learnable windows that can be reused across images. Weight sharing eliminates the need to learn the “edges” for each individual position.
In the actual image, each window covers a small area of two-dimensional pixels, and these windows can span across different color channels. Each window generates its own feature map. The subsequent layers expand the visible range, allowing for the combination of local signals. Pooling operation reduces the complexity by combining neighboring pixels into a single value, such as the maximum value of those pixels. This process can reduce resolution requirements and computational cost, but it may also lead to the omission of minor defects in the image. Another approach involves breaking the image into smaller chunks, and using Transformers to exchange information between these chunks (Chapter 9).
### How does the output of this task look like?
Assigning a label of “vehicle” to each image is an act of classification. Identifying the category of each vehicle within the image is a task related to object detection. Assigning labels like “vehicle”, “road surface”, or “background” to each pixel is related to segmentation. If a parking lot needs to determine whether a vehicle has crossed the line, using just a single “vehicle” label is insufficient. The level of detail in these labels directly determines what training data the model will receive.
### From sound to text
The microphone converts air vibrations into digital signals that are arranged over time. For example, if sampling is done 16,000 times per second, then each second of recording will contain 16,000 samples. One approach involves breaking the recorded sound into short segments that overlap each other. The energy at different frequencies during each segment is calculated, and these data are then displayed as a spectrum diagram. The encoder converts the sound into a series of representations, and the decoder uses this information to generate text. By training with pairs of recorded audio and transcribed text, the probability of correct word order can be increased.
> Multimodal refers to models or systems that can process more than two types of information. When training with pairs of images and descriptions, it’s possible to increase the similarity between matching images, while reducing the similarity between mismatched images. This phenomenon is known as contrastive learning. For example, when searching for “bikes in the rain,” the question and candidate images can be encoded together, and then sorted based on their similarity. CLIP provides a representative example of this approach.[3]
> Self-test 7: If the small window is changed to the range [1, –1], how many responses will be generated? What different information does this provide about the same edge?

## 08 From word counts to next-token prediction

Let’s assume that the tokenizer successfully breaks the phrase “Please go to East Gate” into three tokens. In the small corpus, the phrase “Please go” is followed by “East Gate” three times, and once by “West Gate”. A simple predictor could assign a probability of 3/4 to East Gate and 1/4 to West Gate. This is called conditional probability, which refers to the likelihood of something occurring given certain prior conditions. If a user says “Please come tomorrow afternoon”, it might be impossible to find a matching segment from the previous text. Neural language models allow similar contexts to share parameters.
### Where is the self-monitoring signal hidden?
In one training session, the same sentence can be spaced out by one position: input “〈Start〉 Please go to East Gate”, with the goal being “Please go to East Gate 〈End〉”. For each position, only the current position and its left side are considered. The cross-entropy between the predicted distribution and the next actual token is calculated, and then averaged, backpropagation is performed, and the parameters are updated. The labels are directly taken from the original text, which is why it’s called self-supervised learning. Pre-training involves performing this kind of general learning on a wide range of data, providing a starting point for many subsequent tasks.
### From a general concept to a specific word
The model computes a raw score, or logit, for each item in its vocabulary. Softmax exponentiates each score and divides by the sum of all the exponentials. For two scores ln(3) and 0, the exponentials are 3 and 1 and the probabilities are 0.75 and 0.25. Greedy decoding always takes the highest score. Sampling will occasionally pick West Gate. Before softmax, divide the logits by the temperature T. A lower T concentrates the distribution. Here T = 0.5 gives probabilities of 9/10 and 1/10.
> If “Ximen” is selected, the model will add it to the previous sequence, and then predict the next token. This process continues until the number of tokens reaches the limit or the length of the sequence is reached. This is known as autoregressive generation. The conditional probability of the entire sequence is equal to the product of the probabilities of each token selected in each step. For example, if “Ximen” is selected with a probability of 0.25, and then the sequence ends with a probability of 0.8, then the probability of this final sequence is 0.2.
### Why does something that seems reasonable still potentially be incorrect?
“Please go to Ximen” is a coherent sentence. But whether Ximen is open today is another matter. If both versions of the information are present in the training data, the model might provide dates and locations that have no basis in reality. Such results, although seemingly plausible, are actually incorrect or contradictory to the facts. Reducing the temperature only makes the choices more focused; if the wrong location receives the highest score, the greedy decoding method will still lead to incorrect decisions.
> Self-test 8: If the conditional probabilities of selecting the token in the first two steps are 0.8 and 0.5 respectively, what is the probability of their consecutive occurrence? Can this number be directly used as the probability that the sentence is correct?

## 09 How attention brings context into a word

"The campus card is lost in my backpack. It has been reported lost." When reading "reported lost", the campus card is more worthy of attention than the backpack. How can this be represented as changing with context? Self-attention actively assigns weights to visible locations, and then sums up the information provided by these locations. Below, numbers are artificially given to observe the information transfer; the actual weights and vectors are obtained through training.[1]
### Spread out the calculation of attention at one time
The representation of each position is multiplied by three learnable matrices, resulting in three elements: the query Q, the key K, and the value V. The query describes what is being sought at the current position; the key participates in the matching process; while the value carries the information that needs to be transmitted. For ease of calculation, we only consider two candidate positions, each represented by a number. Let’s assume the query q = 1, and the two keys are ln(3) and 0. The corresponding values are 8 and 4.
> ① Matching: The dot product of q and the two keys results in ln(3) and 0 respectively. ② Normalization: After softmax calculation, the values become 0.75 and 0.25. ③ Aggregation: The output is calculated as 0.75×8 + 0.25×4 = 7. If the two keys are swapped while the values remain unchanged, the output will become 5. It can be seen that the degree of matching determines the proportion of each content in the final output.
In multi-dimensional queries, the matching score is usually divided by the square root of the key dimension to control the scale of the scores. In this case, the dimension is 1. Each attention head has its own projection, allowing for the combination of different pieces of information. In language generation, causal masks are used to hide future positions, setting the attention weight of the hidden items to zero. Otherwise, the answer would be read in advance during training.
### Combine them to form a Transformer
The token numbers are obtained from tables to obtain vectors. The model also needs to represent the order of operations, such as adding position encodings or introducing relative position information when calculating queries and keys. At each layer, attention is used to transfer information between positions; feedforward networks perform non-linear transformations on features within each position. The residual connection adds the original representation back into the transformed result, and normalization adjusts the numerical scale to make deep networks easier to train. After stacking these layers, the score for the next token is calculated using the representation of the last position.
The classic Transformer uses both an encoder and a decoder for translation. Many autoregressive language models employ a decoder-based architecture with causal masks. Encoder-based models can also view entire segments bidirectionally, which is useful for classification or extracting retrieval vectors. Attention weights can reveal the mixing of information from certain layers and heads, but they cannot explain how the entire model reaches its final decision.
> Self-test 9: If both keys are set to 0, and the values remain 8 and 4, what will be the output? What will happen if the second item is also masked?

## 10 Training and deploying a chat assistant

### Three ways to change behavior
Pre-training learns about the broad patterns between tokens. Supervised fine-tuning (SFT) continues the training process with "requests + demonstration answers," typically focusing on calculating the loss for the answer part. For example, providing a short and complete demonstration for the request "Please describe the process of renting a bike in one sentence." Preference training involves collecting both more acceptable and less satisfactory answers under the same request. One approach in RLHF is to first train a reward model to score the answers, and then use reinforcement learning to improve the expected score of the strategy. There are also methods that directly adjust the model based on paired preferences, such as DPO.
Tips refer to the instructions and materials provided during the use of the system. Changing these tips will alter the context in which the reasoning process takes place; fine-tuning, on the other hand, updates the parameters of the model. Showing the model three already solved problems, followed by the fourth problem, is known as “context learning”. Whether the user can recall these three problems after turning off the session depends on whether the system has saved and reloaded any historical or external information.
### Track a request over time
The user asked, "What time does the East Gate close?" The system first combines system instructions, available conversation history, and questions, then breaks them down into tokens. The model performs forward calculations on these inputs, a process called pre-filling. Subsequently, each step generates a new token, which is called decoding. The server can cache the keys and values from previous steps (KV cache), allowing reuse of previous calculations in subsequent steps. Caching requires memory; the length of input and output that can be stored is also limited by the context window.
> What do parameters, context, and cache actually represent? The parameters in the model version can serve multiple users; context contains information that can be referenced during execution; while the KV cache stores intermediate results of this process. All three components may consume memory, and their capabilities and lifespan also vary from each other.
### Why do large models require so much computing power?
GPU can process a large number of multiplication and addition operations in parallel. During training, many positions can be predicted in parallel, while future information is still isolated using masks. In conventional autoregressive generation, the next token depends on the previously selected token. Single responses involve serial waiting. Quantization uses fewer digits to represent weights and other numerical values, which can reduce memory overhead. However, the quality of the results needs to be rechecked. The MoE model uses routers to select partial expert networks for each input position, ensuring that only a subset of parameters is activated at each calculation.
Some reasoning models use verifiable answers as rewards during subsequent training phases. They also allow for the generation of multiple candidates during the answering process. DeepSeek-R1’s report demonstrates how reinforcement learning can be used to improve the performance of reasoning tasks.[5] It’s possible for answers that contain errors but still match the final numerical values to win awards. Evaluation should take into account various types of questions, as well as costs and failure scenarios.
> Self-test 10: A student corrected the prompts, and the model then answered correctly. Does this phenomenon prove that the model has truly learned new knowledge? How can we design a simple comparison test?

## 11 Generating an image from noise versus continuing a text

The goal is to generate images of “blue bicycles parked under ginkgo trees”. This involves using a diffusion model, where during the training phase, existing images are artificially disrupted to create new, comparable examples for practice. The process involves generating a noise level t, and then mixing the original image with this noise. When the network encounters a noisy image along with the value t, it attempts to predict the amount of noise that has been added to the image. The deviation between the predicted and actual values serves as a signal for training purposes.[2]
### A practice in denoising pixels
We use a number to represent the “clean” pixels: x = 0.8. At certain moments, we take the mixing coefficients 0.8 and 0.6; the sum of their squares is 1. If the noise level is e = -0.5, then the noisy value becomes z = 0.8x + 0.6e = 0.34. The model assumes that the noise level is -0.4. To calculate the “clean” value, we use the formula: (0.34 - 0.6 × (-0.4)) / 0.8 = 0.725. If the estimation of the noise level is completely accurate, then the original value of 0.8 can be restored. Real-world images contain many pixels, and the same noisy value may come from different original images. Therefore, the network needs to use surrounding structures to make estimations.
### Where did the original image come from during the actual generation process?
After the training is completed, the process starts again from a new random noise point. Each step involves considering the current state, time step, and text representation, and determining the direction of movement towards a cleaner representation of the image. The step size and whether to introduce random elements are determined by the sampler. This iterative process continues until the desired image is obtained. With the same prompt, the image may differ if the starting point is changed, as well as the orientation of the steering wheel and the arrangement of leaves. In the latent space, the image is first compressed into a smaller continuous representation, and then decoded back into pixels using the decoder.
### How do I compare the various routes that were generated?
Autoregressive processes continuously generate subsequent elements in sequence; diffusion processes repeatedly refine the entire noisy representation. Flow matching techniques determine the direction of motion at different times and locations, allowing noise to be gradually transferred along this vector field towards the sample distribution during generation. Generative Adversarial Networks (GANs) enable the generator to create synthetic samples, while discriminators help distinguish between real and synthetic data. Both components are trained alternately. Variational Autoencoders (VAEs) learn how to represent data in a sampled manner, along with decoders that can reconstruct data from these representations. These techniques can be combined together; there are various implementations for images, audio, and text as well.
> The fact that a picture has sharp edges doesn’t necessarily mean it follows the instructions correctly. If users request three blue cars, we need to check the number of cars, their colors, whether they are occluded by other objects, as well as the diversity of the images generated over multiple iterations. The evaluation metrics should be tailored to the task for which this tool is intended to be used.
> Self-test 11. In this example, what clean value do we recover if the network predicts zero noise? What might make two images different even if the model gets the same prompt every time?

## 12 When one choice changes the next

The book delivery robot needs to carry the books from the entrance to the counter. A map with marked distances is provided, and the program can use this to find the best path. If the patterns of traffic on the ground are unknown, the robot can still attempt various actions in a simulated environment, and learn strategies based on feedback. Both methods solve problems under different conditions, but they can still be integrated into the same system.
### Symbols, searching, and planning
Represent places as nodes and paths as edges to turn a map into a graph. The route from the entrance to the counter via A has legs of 2 and 5 meters. Via B they are 4 and 1 meters, a shorter total of 5 meters. Dijkstra’s algorithm expands nodes in order of accumulated cost to find a shortest path on a graph with nonnegative edge weights. A* adds an estimate of the remaining cost to guide the search. A plan can also specify preconditions and effects. For instance, you must swipe a card to open a door before you can go through. Explicit rules are easy to check, but someone must maintain the map and constraints.
### Why is it difficult to understand the feedback in reinforcement learning?
The state represents the environmental description upon which decisions are based. Actions are the optional operations that can be performed, while rewards are the numerical feedback received after executing those actions. The strategy refers to the rules by which actions are chosen from the available states. If each step taken results in a deduction of 1 point, and 10 points can be earned upon reaching the counter, then the system should consider the total rewards for the entire journey. The discount factor ensures that rewards for longer distances are assigned less importance. Actions that remain uncertain during exploration are chosen based on the currently estimated best action.
> This represents an update in Q-learning. The Q(s,a) function represents the estimated expected discounted reward that can be obtained by taking action a in state s. Suppose the previous estimate is 2, the reward for this step is -1, the best action in the next state is estimated to be 6, and the discount factor is 0.9. Thus, the goal for this step is to achieve -1 + 0.9×6 = 4.4. With a learning rate of 0.5, the new estimate would be 2 + 0.5×(4.4–2) = 3.2. This constitutes one update in Q-learning.
### How robots integrate perception and decision-making processes together?
The camera and distance sensor provide observations, while the perception module estimates the position of obstacles. The planner determines the path to take, and the controller adjusts the speed of the wheels based on the degree of deviation. This process continues, with new observations being received, thus creating a closed-loop system. If only speed is considered as a reward, the strategy may choose a rough path. Therefore, the task design should also take into account constraints related to collisions and delivery conditions. The world model learns “what might be seen next, given a certain state and action”, allowing the planner to compare different actions during simulations. Simulation errors can accumulate over multiple steps in the prediction process.[6]
> Self-test 12: If the process is terminated at this step, then the future value is set to zero. Using the old value of 2, the termination reward of 10, and a learning rate of 0.5, what is the result after updating the parameters once?

## 13 Connecting a language model to documents, tools and memory

The campus handbook states that the East Gate is closed at 22:00 on weekdays. However, the announcement during the exam period states that the closing time is extended to 23:00 this week. A student asked what time the gate would close tonight. Even a model that can calculate probabilities accurately still needs to know which day it is and which announcement is valid. This problem is suitable for solving with a Retrieval-Augmented Generation (RAG) system.[4]
### Building a database and asking questions are two separate processes
During the database creation process, all approved manuals and announcements are collected and organized into segments based on relevant criteria. The titles, expiration dates, and sources of these segments are also recorded. Each segment is converted into a vector using an encoder, and an index is created for easy retrieval. When questions are asked, those questions are also encoded, and vectors are compared using techniques such as cosine similarity (i.e., the dot product divided by the product of the lengths of the two vectors). Keyword-based retrieval can further complement this approach, allowing for more precise matching of questions with relevant segments. The rearcher performs more detailed relevance judgments on a small number of candidate segments.
When generating the response, the retrieved text along with the date should be provided to the language model. The model is expected to provide an answer based on the applicable terms and to indicate the source. An ideal response would be “If tonight falls within the exam week specified in the announcement, the East Gate will close at 23:00.” Additionally, a link to the relevant clause should be included. If the system knows the date and the validity period matches, it can directly provide the required time. If the campus or date is missing, additional information needs to be obtained. Retrieving an older version of the manual, ignoring any exceptions during generation, and citing paragraphs that do not support the conclusion are three different types of errors.
### When will the tool be called upon to be used?
“How many bikes are located near the library?” The answer changes over time. Tools are used to generate structured requests—for example, requesting information about a specific site number. The application checks parameters and permissions before making queries to real-time services. The tool returns information stating, “At 17:35, there are 6 bikes nearby.” The model responds based on this information, while also keeping track of time. It’s the language model that initiates the requests; it’s the application that actually retrieves data from the database.
> The agent organizes the processes of observation, decision-making, execution, and result evaluation into a repeatable cycle. To find the nearest station with available bikes, the system first checks the operating hours, then the inventory status. If the inventory is zero, the system will proceed to the next station. It’s necessary to define when to stop, which tools can be used, and how to handle conflicts or data shortages.
### Where exactly does knowledge exist?
The parameters store the statistical patterns derived from the training process. Conversation history involves reinserting previous text into the context for better understanding. External databases keep records that can be retrieved based on keywords or similarity metrics. When the name of the teaching building changes, the data with expiration dates needs to be updated, along with the corresponding indexes. This usually ensures that the next time retrieval is performed, the new name will be used. If the problem lies in the model generating overly long answers, then it’s necessary to review the prompts, examples, or adjust the training objectives accordingly.
> Self-test 13: The assistant can quote the text of expired announcements accurately, but gets the closing time wrong this time. What information should be checked when retrieving the materials, generating the input data, and determining the final answer?

## 14 Updating beliefs with evidence under uncertainty

The lights on campus often turn on during rainy days. But how can we be sure that it’s really raining when the lights are on? There’s another classic approach to solving this problem: convert all assumptions about the world and observational evidence into probabilities, and then update our judgments based on new observations. This approach is particularly useful in sensor fusion, fault diagnosis, and sequence estimation.
### Translate “probability” into terms like “number of people” or “number of days”
Imagine there are 100 days that can be compared. Out of these 100 days, 20 of them are rainy days, and during those 20 days, the lights were on for 18 of them. The remaining 80 days are dry days, and during those 80 days, the lights were also on for 16 of them. If we only consider the days when the lights were on, we would see a total of 18 + 16 = 34 days. Of these 34 days, 18 days were rainy, which is approximately 53%. Although there is a 90% chance of the lights being on on rainy days, the probability of it being rainy after seeing the lights being on is still just slightly over half.
> The prior probability is the probability of rain before observing the light being on, which is 0.2. The likelihood is the probability of observing this evidence given that it is raining, which in this case is 0.9. The posterior probability is the probability of rain after observing the light being on. The Bayes formula for this situation is P(rain | light is on) = P(light is on | rain) × P(rain) / P(light is on) = 0.9 × 0.2 / 0.34.
### Let the estimates be updated over time
The robot knows that it is located at around the middle of the corridor. After taking one step, it predicts its new position based on its current speed. However, since the wheels may slip, there is some uncertainty in the predictions. Then, the camera captures the number plate. The robot considers whether it would be reasonable for the number plate to be located at each of the possible positions, and adjusts the probabilities associated with each position accordingly. This process of “predicting based on movement, then correcting based on observations” is known as filtering. If two doors look similar, it’s more useful to keep multiple candidate positions in mind rather than assuming one position too early.
### Predicting relationships and causal relationships
In historical records, people who carry umbrellas are more likely to be late. It’s possible that heavy rain causes both the need to use umbrellas and traffic congestion at the same time. Leaving the umbrella at home doesn’t necessarily mean you can arrive at school faster. Predictions focus on what will happen after certain conditions are met, while causal studies investigate the effects of changing one factor. When testing new scheduling strategies, it’s useful to conduct randomized controlled trials at comparable locations or during similar time periods. Also, pay attention to how the movement of the same bike between different locations affects overall traffic flow.
> Self-test 14: In another campus, the probability of rainy days is only 10%. The probability of lights being on during rainy days remains at 90%, while the probability of lights being on without rain remains at 20%. Using a calculation based on 1000 days, we can calculate the probability of rainy days after adjusting for lighting conditions.

## 15 Choosing a technical approach for an application

Breaking down the selection process into three stages: What output is desired? What signals or rules can be obtained as feedback? Who will take actions based on the output? The term “self-monitoring” refers to how the signals are generated; “Transformer” describes how the network processes data; while “agent” indicates how the system organizes its actions. These three terms can be used simultaneously to describe different aspects of the same system.
### Understand five brief design documents thoroughly
Campus Station Prediction. By inputting historical borrowing and returning patterns, weather forecasts, and other relevant data, the system can predict demand for the next hour. We use last week’s data as a baseline, then compare this with predictions made using advanced algorithms or temporal networks. We also analyze errors during weekdays and holidays, using past training data to improve predictions. If the goal is to reduce the number of available bikes for borrowing, we need inventory management and scheduling mechanisms to turn these predictions into actual actions.
Course recommendations. First, hundreds of courses are selected based on the similarity between students’ preferences and those of the courses themselves. Then, these choices are further refined by considering prerequisites, time constraints, and user preferences. You can see which of the top ten recommendations are actually favored by students, and determine whether new courses have a chance to be featured. The popularity of a course is influenced by its previous recommendations. It’s possible that the model has learned that “the most popular courses are those that have been recommended more often.”
Factory quality inspection. To identify and eliminate parts with cracks, it’s necessary to use labeled images to train the classification algorithm. To provide proper guidance for repairs, the location of defects needs to be determined. Data should be organized by workpiece, batch, and date. Multiple images of the same workpiece should be stored in the same dataset. During evaluation, not only should any missed detections be addressed, but also the costs associated with unnecessary rework caused by incorrect elimination decisions should be calculated.
Image and text retrieval, as well as content generation. Image library searches for “blue bicycles” should return existing images, which is suitable for image-vector retrieval purposes. Poster design, on the other hand, requires generating new compositions, which is suitable for conditional generation scenarios. The former focuses on ensuring that the correct images appear among the top results. The latter also needs to ensure that colors, quantities, text, and composition meet certain constraints.
Scientific modeling. Given a molecular representation, the model can predict certain properties, allowing us to identify candidates that deserve further measurement. If both the training set and the test set contain many molecules that are similar to the target molecule, the results may overestimate the performance of new types of molecules. Grouping samples with similar structures before classification can make the process more accurate in identifying new types of molecules. The target quantities measured in experiments remain the basis for evaluation.
> Route quick lookup: The constraints are clear, and the actions can be enumerated. We should first consider rules and search algorithms. With sufficient structured historical data, we can try statistical learning or tree-based methods. For raw images, voices, and texts, deep learning techniques can be utilized for representation tasks. If new content needs to be generated, generative models are a good option. For continuous interactions, planning, control, and reinforcement learning should be considered. Many applications require multiple of these techniques simultaneously.
> Self-assessment 15: Both “Recommended Idle Study Rooms” and “Generating an Ideal Study Room Design” involve the use of the term “study room”. Please provide appropriate data sources, output formats, and evaluation methods for each scenario.

## 16 Final lab: train and diagnose a system

### Experiment A: Observing Model Learning Using Python
Run the following code in Python 3. The data is deliberately structured with 4 minutes per kilometer to test the learning process. The first two rows are used for training, and the third row is used for prediction at the end. In each iteration, the same w is used to calculate all errors, then the average gradient is calculated and updated. This can also be done on paper in the same order.
```python
train = [(1, 4), (2, 8)]
w = 2.0
for step in range(5):
    errors = [w * x - y for x, y in train]
    loss = sum(e * e for e in errors) / (2 * len(train))
    grad = sum(e * x for e, (x, y) in zip(errors, train))
    grad = grad / len(train)
    print(step, round(w, 4), round(loss, 4))
    w = w - 0.1 * grad
print("prediction:", round(w * 3, 4))
```
The first printout shows the weights and loss before the update, which should be 0, 2.0, and 5.0 respectively. The average gradient for the first update is (-2×1 - 4×2)/2 = -5, so the weight for the next row is 2.5. After five updates, the predicted time is approximately 10.5762 minutes, and the true value for the third row is 12. Let’s iterate a few more rounds to see how the difference changes. Then, change the learning rate to 1; pay attention to whether the error is decreasing or increasing, and explain this using the slope.
### Experiment B: Focusing the issues on specific modules
Write three notes. A says “East Gate normally closes at 22:00.” B says “From November 16 to 22, East Gate stays open until 23:00.” C says “West Gate is open around the clock.” Someone asks when East Gate closes on November 18. As the retriever, choose the two most useful notes. As the generator, give a one-sentence answer citing your sources. Now remove B and answer again. What can you still establish and what evidence is missing?
### Acceptance and review
For Experiment B, write three additional test questions: one regarding issues related to dates that are no longer valid, one regarding issues related to Ximen, and one regarding issues related to information that has never been accessed from Beimen. Mark each question as follows: “Does the evidence exist? Has it been retrieved? Is the answer supported by evidence?” In this way, even if the overall accuracy rate remains the same, it will be possible to determine whether the issues are related to insufficient data, incomplete searches, or problems related to incorrect data generation.
> Design a service that informs new students about where they can leave their bikes tonight. Include a flowchart, a real-world example of how the process is carried out with timing information, an example of data conflicts, as well as metrics for evaluation of retrieval efficiency, response time, and real-time functionality. At the end of the book, a reference section provides a verifiable solution to this problem.

## 17 Matrices and backpropagation

### A ledger that records the structure of a layer network

> How can the same set of weights handle errors that come from multiple samples?

Chapter 2 uses dot products to make predictions once. Let’s represent the records of the three cyclists as a matrix X. Each row represents one cyclist, and each column represents one of the features. If X is a 3×2 matrix, and the weights w are 2×1 matrices, then the resulting product will be a 3×1 matrix. The two elements on the inner side correspond to the number of features being summed over; the three and one elements on the outer side determine the shape of the result. The bias b can be applied to each of the three rows.

Let the residual be e = Xw - y. Train using the half-square loss method with sample means. The gradient of the j-th weight is equal to the sum of the residuals in each row multiplied by the j-th feature, then averaged over all rows. Expressed in matrix form, this becomes g = Xᵀe/n. Transposing Xᵀ allows the features that were originally spread across one column to be arranged into a single row, allowing for dot products with all residuals.

#### Symbols and conventions

X represents samples × features; w represents features × outputs; e represents samples × outputs. The superscript T indicates that rows and columns are exchanged along the main diagonal.

### How do the two riding conditions share out the errors?

The three recorded distances and uphill slopes are (1,0), (2,1), and (3,0), with durations of 3, 8, and 9. Let the initial values of w be [2,1], with no bias applied. The predicted values are 2, 5, 6, and the residuals are -1, -3, -3. The initial loss is calculated as (1 + 9 + 9) / 6 = 19/6.

The distance gradient is (−1 − 6 − 9)/3 = −16/3 and the uphill gradient is (0 − 3 + 0)/3 = −1. With learning rate 0.15, the new weights are [2.8, 1.15]. The second prediction becomes 6.75. Both features see the same residuals but receive different signals from different examples.

#### Comparative records

| Row | Prediction | Residual | Distance gradient contribution |
| --- | --- | --- | --- |
| 1 | 2 | －1 | －1 |
| 2 | 5 | －3 | －6 |
| 3 | 6 | －3 | －9 |

### Tracking the learning rates of two sets of weights

During runtime, samples are read line by line, and the residuals are saved in a list. Each time, two gradients are calculated using the old parameters before updating them. By comparing the number of steps, distance weights, and uphill weights in the output, we can observe the impact of having only one uphill record.

```python
rows = [(1,0,3), (2,1,8), (3,0,9)]
a, b = 2., 1.
for step in range(9):
    print(step, round(a,3), round(b,3))
    e = [a*x+b*h-y for x,h,y in rows]
    ga = sum(v*r[0] for v,r in zip(e,rows))/3
    gb = sum(v*r[1] for v,r in zip(e,rows))/3
    a, b = a-.15*ga, b-.15*gb
```

#### Running results

```text
0 2.0 1.0
1 2.8 1.15
2 3.025 1.212
3 3.086 1.249
4 3.101 1.278
5 3.102 1.304
6 3.1 1.329
7 3.097 1.352
8 3.094 1.375
```

It can be observed that the weight assigned to uphill sections increases quite slowly. The distance-related weight can account for a portion of the errors associated with uphill sections. However, based solely on the changes in these coefficients, it is not possible to determine which feature is more responsible for these errors.

> Change one condition: change the uphill flag for the second sample to 0. First, determine which column of parameters remains unchanged throughout the process, then proceed with the verification.

### Connect the computational graph to the new problem

#### 1. If a learnable bias is added, with the initial bias being zero, what will be the gradient it receives in the first step?

Each row has a local slope of 1 for the bias, so the average residual, which is equivalent to the gradient, is -7/3. With a learning rate of 0.15, the bias becomes 0.35. It should be updated simultaneously with the two weights.

#### 2. What will happen if there are exactly six records, which are essentially two copies of each of the original three records? How will the first update be performed in this case?

When the loss is taken as the average, both the numerator and the number of samples double, while the gradient remains unchanged. If the program sums up the losses, and the learning rate remains the same, the update amplitude will double.

#### 3. If all the uphill metrics are set to zero, can the system recover from the uphill penalties during training?

Every product of this column is zero. Whether there is an uphill effect in the target or not, the gradient remains zero. It is necessary to first check the feature records or select samples that can reveal any uphill differences.

> Migrating applications: The same matrix-based approach can be used to train the energy prediction model. If any new input features are added after deployment, it’s necessary to ensure that the order of these features matches the weight dimensions specified in the model.

## 18 Least squares and ridge regression

### From minimal errors to stable coefficients

> Why do two sets of highly similar features make it difficult to interpret the coefficients?

Least squares minimizes the sum of squared residuals. Sometimes, many sets of coefficients yield nearly identical predictions. If two sensors report the same distance, the model can only identify the sum of their coefficients from the data. A slight change in the labels can significantly affect a particular coefficient.

Ridge regression adds a penalty in the form of the square of the coefficients to the original loss. It is expressed as L = half of the sum of squared residuals + λ × half of the sum of squared coefficients. The gradient of each coefficient increases by λw. λ represents the regularization strength. The unit of the coefficients affects the penalty term; therefore, in practice, features are often standardized first, and the intercept is handled separately.

#### Symbols and conventions

When λ=0, it corresponds to the ordinary least squares method. When the coefficients are fixed, the lines representing the squared distances form circles; the smallest circle intersects this line at symmetric points.

### When both rulers yield the same reading

Considering only the sample where x=1 and y=6, both input columns are equal to 1. Without any penalties, the predictions for (6,0), (3,3), and (9,−3) are all 6. When the fixed coefficients are considered, a balanced distribution minimizes the sum of squares. Therefore, for any positive value of λ, the optimal solution occurs when both coefficients are equal to each other. This can be denoted as a.

Deriving the first coefficient, we get (2a－6) + λa = 0. Therefore, a = 6/(2 + λ). When λ = 1, the result is (2,2), with a prediction of 4, and a residual of -2. The model accepts some training errors in exchange for smaller parameters.

#### Comparative records

| Candidate coefficients | Prediction | Squared residual | Sum of squared coefficients |
| --- | --- | --- | --- |
| (6,0) | 6 | 0 | 36 |
| (3,3) | 6 | 0 | 18 |
| (2,2) | 4 | 4 | 8 |

### Follow a regularized path

The intensity is gradually increased from almost zero. The columns showing the output results are organized as follows: intensity, each coefficient, training squared error, and the sum of the squares of the two coefficients. The last two columns demonstrate how these two quantities in the objective function exchange places with each other.

```python
for strength in [.01,.1,.5,1,2,4,10]:
    a = 6 / (2 + strength)
    fit = (2*a - 6)**2
    penalty = 2*a*a
    print(strength, round(a,3),
          round(fit,3), round(penalty,3))
```

#### Running results

```text
0.01 2.985 0.001 17.821
0.1 2.857 0.082 16.327
0.5 2.4 1.44 11.52
1 2.0 4.0 8.0
2 1.5 9.0 4.5
4 1.0 16.0 2.0
10 0.5 25.0 0.5
```

These are completely identical features, and can be parsed and solved using appropriate methods. In practical applications, a series of values for λ are first determined based on the training data. Then, an independent validation set is used to select the best value for λ. The test set is only used after the selection of the optimal value for λ in order to estimate performance.

> Change one condition: replace “target 6” with “12”. The optimal coefficient becomes twice as large. Also, check how the two types of squared quantities scale at the same intensity.

### Before reaching a conclusion regarding the coefficients, three checks need to be performed

#### 1. If two coefficients add up to 6 when added together, how can we prove that the square of the point (3,3) is the smallest possible?

Written as (3+d, 3-d), the sum of squares is 18+2d². The minimum value occurs when d=0. Ridge regression produces symmetric solutions for duplicate columns, which is determined by the objective function.

#### 2. When λ increases, the training error also rises. Can we assume that the validation error also increases accordingly?

No. The training error only considers the degree of fit between the model and the actual data. Strong constraints may sometimes reduce the model’s ability to follow random noise. The validation error may decrease at first, and then increase again.

#### 3. The unit of distance has been changed from kilometers to meters. Why do we need to reconsider the value of λ?

The coefficient required for contributing to the same distance has been reduced to one-thousandth. The cost associated with quadratic penalties has also significantly decreased. By unifying the units or performing standardization on the training set, it becomes possible to make the values more comparable.

> If the area and length of a room are highly correlated with its height, ridge regression can accurately predict these relationships. However, the coefficients assigned to each factor cannot directly explain the causal benefits of a specific renovation project.

## 19 Cross-entropy, entropy and perplexity

### Measuring the unexpectedness of a message using logarithms

> Why are language models particularly afraid of making extremely confident mistakes at once?

If the probability of a token appearing is p, then -ln p can be used to describe how unexpected it is to the model. The combined probability of two consecutive tokens is the product of their individual probabilities; taking the logarithm allows us to add the costs at both positions. Cross-entropy here refers to the average cost of the observed actual tokens.

If the true distribution is q, then using the model distribution p to encode it results in an expected cost of H(q,p) = –Σqᵢ ln pᵢ. By replacing p with q, we obtain the entropy H(q). The difference between these two values represents the KL divergence D(q||p). This quantity measures the additional average cost incurred when using p instead of q. The order of the exchange generally affects the outcome.

#### Symbols and conventions

ln is expressed in base e, with the information unit being nat. When converted to a logarithm in base 2, the information unit becomes bit. When calculating perplexity, the base of the exponent must be the same as the base of the logarithm.

### Two transcripts for the same piece of text

The probabilities of choosing the correct word at two positions are 0.8 and 0.5 respectively. The sequence probability is 0.4, and the average loss is -ln(0.4)/2, which is approximately 0.458. Taking the exponent of the average loss gives a perplexity of approximately 1.58. If each step involves choosing between two equally likely words, the perplexity will exactly equal 2.

Some models can correctly guess the position of the word nine times in a row, earning a reward of 0.99 for each correct guess. However, at the tenth attempt, they only get a reward of 0.001. The total reward for the last guess is approximately 6.91, while the rewards for the first nine guesses together amount to only about 0.09. By simply reporting how many times they were correct, it’s possible to hide this discrepancy in the probability distribution between different guesses.

#### Comparative records

| Probability of the true token | Loss per step | Interpretation |
| --- | --- | --- |
| 1 | 0 | No surprise |
| 0.5 | 0.693 | Two equally likely options |
| 0.1 | 2.303 | Low probability for the true token |

### Choosing a probability model for a biased coin

The true positive probability is set to 0.8. The scanning model predicts a positive outcome with a certain probability. The output includes the model’s probability estimates, theoretical cross-entropy values, and additional costs associated with the actual entropy. Since we use the true distribution directly here, there is no need for sampling.

```python
from math import log
q = .8
def cost(p):
    return -q*log(p) - (1-q)*log(1-p)
for p in [.1,.3,.5,.7,.8,.9,.99]:
    print(p, round(cost(p),4),
          round(cost(p)-cost(q),4))
```

#### Running results

```text
0.1 1.8631 1.3627
0.3 1.0345 0.5341
0.5 0.6931 0.1927
0.7 0.5261 0.0257
0.8 0.5004 0.0
0.9 0.5448 0.0444
0.99 0.9291 0.4287
```

At 0.8, the additional cost is zero. Comparing 0.99 with 0.7: there is a significant cost involved when dealing with situations where negative outcomes still occur due to insufficient probability.

> Change the condition, run the simulation again with q = 0.5. Verify that the losses for p = 0.3 and p = 0.7 are equal, and explain why the symmetry disappears when q = 0.8.

### What does knowing a fraction tell us about something?

#### 1. For the same text, if one model breaks it down by words, and another model breaks it down by tokens, can we directly compare the perplexity of each token?

The unit of measurement has changed. It is necessary to compare results using the same training set and segmentation method. Alternatively, please provide the negative log likelihood values normalized to the same unit of measurement (such as bytes). Also, clarify the coding conventions clearly.

#### 2. If the training distribution contains events with positive probabilities, but the model assigns zero probabilities to those events, what happens in the case of cross-entropy?

The corresponding negative ln p diverges, resulting in an infinite theoretical expected cost. In practice, the logarithmic probabilities are calculated directly from the logits using stable operations.

#### 3. Does a decrease in perplexity from 5 to 4 mean that the accuracy rate in answering factual questions has increased by 20%?

The average token prediction for the perplexity evaluation test text. Fact-based questions require independent questions and verifiable answers; there is no fixed conversion between these two metrics.

> When evaluating text completion, it is also necessary to report the source of the test text and the number of tokens. Changes in the corpus composition can also affect the average difficulty level.

## 20 The stability range of gradient descent

### Taking errors themselves as the subject of study

> Why does the loss sometimes oscillate, and sometimes keep increasing?

In Chapter 3, the derivative was determined through small steps. Now, let’s consider the loss L that can be precisely analyzed: L = k(w – m)²/2, where m represents the lowest point, and k indicates the degree of curvature. The gradient is k(w – m). Let’s denote the signed error relative to the lowest point as e. After updating, e will be multiplied by the factor 1 – ηk, where η is the learning rate.

As long as the absolute value of this factor is less than 1, the error margin will gradually decrease. When the factor is positive, it moves closer to one side; when it is negative, it crosses the valley and then moves closer again. When the factor equals -1, it oscillates back and forth without any attenuation. The two-dimensional loss may be steep in one direction and flat in another. The steep direction will limit the globally available step size.

#### Symbols and conventions

The local slope describes the direction of movement, while the curvature k indicates how quickly the slope changes with respect to position. A negative contraction factor corresponds to crossing the valley floor.

### Calculate a safe boundary

Let k = 4, m = 3, initial w = 1, error = -2. When η = 0.1, the factor is 0.6; the next error is -1.2, resulting in w = 1.8. When η = 0.4, the factor becomes -0.6; the next error is 1.2, resulting in w = 4.2. The losses at both positions are the same, but they occur on either side of the valley.

If η = 0.5, the error ranges between -2 and 2, and the loss remains at 8. When η = 0.6, the factor becomes -1.4, and the next error is 2.8, resulting in a loss of 15.68. The convergence range for this model is 0 < η < 0.5, and the local curvature of the real network changes with position.

#### Comparative records

| Learning rate | Error multiplier | First update |
| --- | --- | --- |
| 0.1 | 0.6 | 1.8 |
| 0.4 | －0.6 | 4.2 |
| 0.6 | －1.4 | 5.8 |

### Let the four optimization processes start from the same point

Each line displays the number of iteration cycles and the weights under four different learning rates. First, mark the rows where the value exceeds 3. Then, check whether each column shows a decrease or an increase in value.

```python
rates = [.1,.4,.5,.6]
weights = [1.] * len(rates)
for step in range(7):
    print(step, *[round(w,3) for w in weights])
    weights = [w-r*4*(w-3)
               for w,r in zip(weights,rates)]
```

#### Running results

```text
0 1.0 1.0 1.0 1.0
1 1.8 4.2 5.0 5.8
2 2.28 2.28 1.0 -0.92
3 2.568 3.432 5.0 8.488
4 2.741 2.741 1.0 -4.683
5 2.844 3.156 5.0 13.756
6 2.907 2.907 1.0 -12.059
```

The distances between the first two columns and the optimal value are the same; it is impossible to distinguish the direction difference between them just by looking at the loss curve. During debugging, it is necessary to record both the parameters, the gradient norm, the learning rate, and the validation metrics in order to identify the cause.

> Change one condition. Move every starting point to w = 5. The columns should mirror the original experiment around the minimum at 3. Are the squared losses identical?

### Moving from one-dimensional conclusions to a more realistic understanding of real-world networks

#### 1. For this quadratic equation to reach its minimum value in one step, what should η be worth?

Taking 1/k = 0.25, the shrinkage factor is zero. When the curvatures in different directions are different, a learning rate often cannot satisfy this condition simultaneously.

#### 2. One direction is k=2, and the other is k=20. Gradient descent needs to take into account both directions. What should η satisfy?

It is required that η < 1 and η < 0.1, with the step size being positive. The intersection range is (0, 0.1). Therefore, the progression in the gentle direction may be very slow.

#### 3. Why does Adam track both the gradient and the moving average of its square value at the same time?

The former accumulates direction signals, while the latter estimates the magnitude of the gradient in the near future to adjust the step size for each coordinate. In the early stages, deviation correction is also necessary. It is still affected by the learning rate, and it cannot be assumed that the loss will decrease with each step. See advanced literature A for more details.

> When the training curve deteriorates suddenly, it’s possible to temporarily freeze certain data batches and test smaller intervals. This helps determine whether the same local patterns continue to show improvement or deterioration.

## 21 Probability calibration and decision costs

### Predicting probabilities and taking action are two separate steps

> How can the score of a classifier be turned into an executable decision?

Suppose p is the probability that a bike needs repair. Missing a fault costs 9 and inspecting a healthy bike costs 1. Correct decisions have no additional cost. Inspection has an expected cost of 1 − p, and releasing the bike costs 9p in expectation. Compare the two to derive a threshold instead of guessing 0.5.

This derivation requires that scores represent actual probabilities. “Calibration” refers to the situation where, under many similar conditions, the predicted probability of an event occurring is close to p. By comparing the predicted average values with the actual frequencies, a reliability chart can be created. For samples with small sizes, it’s necessary to report both the counts and their corresponding probabilities.

#### Symbols and conventions

FP represents the situation where a normal bike is mistakenly identified as a faulty one, while FN refers to the situation where a faulty bike is allowed to pass by. If the costs associated with these two scenarios are respectively Cfp and Cfn, then the theoretical threshold can be calculated as Cfp/(Cfp + Cfn).

### The threshold is calculated based on 100 bikes

If there are indeed twenty bikes out of a hundred with a risk level of 0.2 that malfunction, then if all bikes are inspected, the expected cost of loss would be 80. If all bikes are allowed to proceed without inspection, the loss would be 180. Solving the equation 1 – p < 9p gives p > 0.1, meaning that some bikes should be inspected. When the threshold is exactly 0.1, the expected costs of both decisions are equal.

If the score of 0.2 is applied to 100 bikes, only 5 of them actually have faults. If all bikes are inspected, the loss would be 95; if all bikes are allowed to pass without inspection, the loss would be 45. A model that still provides meaningful rankings may also overestimate the risks. Therefore, the validation threshold should be based on data from a deployment environment.

#### Comparative records

| Decision | Actually normal | Actually faulty |
| --- | --- | --- |
| Release | 0 | 9 |
| Inspect | 1 | 0 |

### Convert false positives and missed detections to the same unit of measurement

Assign scores and labels to the eight bikes. Scan six thresholds. Output the thresholds, false positives, false negatives, and total costs. Observe the direction of change in the number of errors when the thresholds are altered.

```python
p = [.03,.08,.12,.18,.25,.45,.7,.9]
y = [0,0,1,0,0,1,0,1]
for t in [.05,.1,.2,.4,.6,.8]:
    fp = sum(s>=t and a==0 for s,a in zip(p,y))
    fn = sum(s<t and a==1 for s,a in zip(p,y))
    print(t, fp, fn, fp + 9*fn)
```

#### Running results

```text
0.05 4 0 4
0.1 3 0 3
0.2 2 1 11
0.4 1 1 10
0.6 1 2 19
0.8 0 2 18
```

The minimum cost calculated based on a small sample size is merely a result of actual measurements. During extended experiments, the cost table remains fixed, and thresholds are determined using validated data. Then, it’s possible to test whether these methods still lead to savings in maintenance resources across different months.

> Change one of the conditions: change the last column to 3×fp＋fn. Then compare the thresholds that result in the most favorable outcomes for the same set of validation data. It’s important to determine whether the changes are due to task-related conditions or model parameters.

### How to explain changes in thresholds to users

#### 1. If the false positive cost increases to 3, while the missed detections remain at 9, what would be the theoretical threshold?

By comparing 3(1–p) with 9p, we obtain a threshold of 3/12 = 0.25. False positives are more costly; therefore, higher risks are required before taking action.

#### 2. If we square all the scores, what happens to the sorting order? Can the original threshold still be used?

The function “square of 0 to 1” is strictly monotonic, and the sorting order remains unchanged. The original risk of 0.2 is now reduced to 0.04. The meaning of this value has changed, and the old threshold cannot be used as it was before.

#### 3. If we can repair up to five bikes per day, how should we handle the remaining cases?

First, calculate the expected net benefits associated with sending each bike for inspection. Then, select the bikes based on their profitability, with those having negative profits not being assigned any spots. It’s also necessary to consider the amount of failures that can be missed due to capacity constraints.

> Migrate applications. If the severity of the failure varies, the cost can be adjusted accordingly based on the sample size. The same threshold only makes sense when the probability and cost assumptions are consistent.

## 22 Decision trees and ensemble error

### From the leaf node, to many trees

> When will voting be able to improve those mediocre predictors?

A deep tree can capture detailed patterns in training data. However, this comes at a cost: even slight changes in the training samples can lead to significant alterations in the boundaries of the tree’s structure. Bagging involves randomly selecting several training sets from the same dataset, then using these sets to create separate trees. These trees are then averaged or voted upon to determine the final decision. Random Forest, on the other hand, chooses candidate features randomly during node splitting, thereby reducing the tendency for different trees to make the same mistakes.

Let’s first consider a “clean” model: three classifiers dealing with a binary classification problem. Their error rates are each e. For majority voting to be correct, exactly two errors or all errors must occur. The probability is given by 3e²(1–e) + e³. However, independence is just an assumption; in reality, multiple models might be confused by the same reverse-light conditions.

#### Symbols and conventions

The randomness in Random Forest comes from the samples used for training, as well as from the candidate features utilized during the inference process. The trained trees can then make deterministic decisions. Related errors refer to situations where several trees fail to make correct predictions on the same dataset.

### List all the scenarios in which losses are likely to occur

Let e = 0.2. The probability of making mistakes in only question A and B, or only in question B and C, or only in question A and C, is each 0.2 × 0.2 × 0.8 = 0.032. The probability of making mistakes in all three questions together is 0.008. Adding these probabilities gives a total of 0.104, which is still less than the individual probability of 0.2. If everyone makes mistakes in the same question each time, the overall error rate will still be 0.2.

Similar structures can also be observed when considering regression scenarios. If the mean error of both predictors is zero, their variances are both equal to v, and their correlation coefficient is r, then the variance of the average error will be v(1+r)/2. When the correlation coefficient is zero, the variance is halved; when it equals 1, there is no change in the average error. Any common system deviations that exist in both scenarios will also remain intact.

#### Comparative records

| Members in error | Probability under independence | Vote |
| --- | --- | --- |
| 0 | 0.512 | Correct |
| 1 | 0.384 | Correct |
| 2 | 0.096 | Incorrect |
| 3 | 0.008 | Incorrect |

### Changing the proportion of common mistakes

Some questions are shared among three individuals, where everyone participates in determining the correct answers at the same time. The remaining questions are judged independently. In both types of questions, the error rate for each individual is set to 0.2. The output should include the proportion of common patterns, the collective error rate, and the relative reduction in absolute errors compared to a single model scenario.

```python
e = .2
independent = 3*e**2*(1-e) + e**3
for shared in [0,.1,.25,.5,.75,.9,1]:
    err = shared*e + (1-shared)*independent
    print(shared, round(err,4), round(e-err,4))
```

#### Running results

```text
0 0.104 0.096
0.1 0.1136 0.0864
0.25 0.128 0.072
0.5 0.152 0.048
0.75 0.176 0.024
0.9 0.1904 0.0096
1 0.2 0.0
```

Even if each of the three members has an accuracy rate of 80%, the overall performance of the integrated model still changes over time. When evaluating a set of models, it’s possible to keep track of the errors made by each model, thereby identifying common factors that lead to failures.

> Change one condition: replace “e” with 0.7. Compare the independent mode with the shared mode, and determine whether majority voting will exacerbate the tendency for members to make systematic mistakes.

### Choose integration over blindly adding more members

#### 1. What happens when the error rates of three independent classifiers are all 0.5? How does this affect the overall performance after integration?

The formula yields a value of 0.5. Adding random decisions that are independent of each other but lack any meaningful signals doesn’t improve the performance of this binary classification problem at all.

#### 2. Is it possible to create ten copies of a tree in the forest, and then vote on them? Will this increase the credibility of the evidence?

Replication increases the weight of this “tree” in the voting process. Each copy of this “tree” makes mistakes at the same locations, thereby failing to create the diversity that the bagging method aims to achieve.

#### 3. What is the difference in the training sequence between the tree structure and the bagging tree?

Members of the bagging method can fit independently. The lifting method fits the signals that have not been explained yet, in sequence. For example, the residual of the squared loss is fitted, and then it is superimposed with a shrinking step size.

> Migrate the applications. Compare the error rates of self-shot images and surveillance images, and calculate the overall error rate for each source. Focusing solely on the average error rate might overlook issues related to certain sources.

## 23 Principal components and low-dimensional representations

### Understanding dimensionality reduction through projection techniques

> When combining two sensors into one value, which direction should be retained?

Principal Component Analysis (PCA) first calculates the mean value of each column, then finds the unit direction that maximizes the variance of the projections. Projections along this direction result in a new coordinate system. Multiplying this vector back into the original space allows for the reconstruction of an approximate representation of the original data. It’s important to keep the length of the vectors within 1; otherwise, simply increasing the magnitude of the vectors can increase the variance of the surfaces.

The covariance matrix summarizes the degree of common variation across different dimensions. For the centered matrix X, when using the population variance convention, we have C = XᵀX/n. The projection variance of direction u is given by uᵀCu. The unit vector that maximizes this value corresponds to the eigenvector corresponding to the largest eigenvalue; here, an eigenvector refers to a direction whose length changes only after being multiplied by C.

#### Symbols and conventions

Unit vectors have a length of 1. Projection coordinates represent distances, and these distances are signed distances. By retaining both the direction and the magnitude, it’s possible to transform low-dimensional coordinates back into the original space.

### A diagonal line helps to maintain two accurate readings

The four central points are (-2, -2), (-1, -1), (1, 1), and (2, 2). When projected onto the horizontal axis, the variance is (4 + 1 + 1 + 4) / 4 = 2.5. On the unit diagonal line at (1, 1), the projection is √2 times the original x-coordinate, resulting in a variance of 5.

The projection coordinates of the point (2,2) are 2√2. When multiplied by this value to get back the unit diagonal line, the point (2,2) is successfully restored. If only the horizontal axis is retained, the reconstructed point becomes (2,0). The squared distance loss is 4. Since all data lies on a single line, one number is sufficient to represent them.

#### Comparative records

| Direction | Variance retained | Mean squared reconstruction distance |
| --- | --- | --- |
| Horizontal | 2.5 | 2.5 |
| Diagonal | 5 | 0 |
| Vertical | 2.5 | 2.5 |

### Rotate the projection axis to measure the reconstruction error

Output direction angle, mean squared projection error, and mean squared reconstruction error. The data has been centered; the mean squared projection error represents the variance of projections. Angles are reported in degrees, but trigonometric functions should be calculated using radians.

```python
from math import sin, cos, radians
pts = [(v,v) for v in [-2,-1,1,2]]
for deg in [0,15,30,45,60,75,90]:
    u,v = cos(radians(deg)), sin(radians(deg))
    z = [x*u+y*v for x,y in pts]
    var = sum(a*a for a in z)/len(z)
    print(deg, round(var,3), round(5-var,3))
```

#### Running results

```text
0 2.5 2.5
15 3.75 1.25
30 4.665 0.335
45 5.0 -0.0
60 4.665 0.335
75 3.75 1.25
90 2.5 2.5
```

For the last column, subtract the retained variance from 5, the mean squared length. This shortcut depends on orthogonal projection. For arbitrary encoder and decoder networks, compare each original point directly with its reconstruction.

> Change the condition to point (v, -v). This will extend the angle scanning range to 180 degrees. The overall average squared length remains 5. Where does the optimal direction lead?

### Let’s check what has been lost during the compression process

#### 1. What happens to the direction of the data after centering it, if all readings are incremented by 100,100?

After subtracting the new mean value, the result remains the same, with the main direction unchanged. When reconstructing to the original coordinates, remember to add back the mean value.

#### 2. Between directions u and -u, which one is the correct principal component?

Both methods draw the same line, but the projection coordinates are opposite in sign. After multiplying by the reverse direction, the resulting images are identical. When comparing results from different runs, it’s important to take into account this difference in sign representation.

#### 3. There is a malfunction that only produces weak signals in directions where the variance is very small. Will the maximum variance criterion be able to protect it from such problems?

It does not provide automatic protection mechanisms. PCA focuses on the overall changes in the input data, regardless of any downstream labels. The number of dimensions retained should be evaluated on a fault detection validation set, and compared with that of the uncompressed model.

> When compressing the time windows of multiple sensors during application migration, it is necessary to fit the mean values and directions using the training dataset. Then, perform the same projection on the test dataset. Otherwise, the evaluation results will include information from the test dataset.

## 24 Convolution, stride and receptive fields

### How does the local window expand towards the depths of the space?

> How large a portion of the original image can a deep response actually capture?

The receptive field refers to the range of spatial locations where a particular feature can be influenced by input signals. The size of the convolution kernel, step size s, and border padding determine the spatial density of the output image. For a signal of length n, if p extra elements are added at both ends, then the output length is calculated as follows: (n + 2p – k) / s, rounded down, plus 1. This method avoids the use of empty spaces in the convolution process.

Let’s assume that the adjacent output centers are located at positions j apart on the original map. The receptive field width is r. Initially, both r and j equal 1. When adding another layer, first calculate the new value of r as r_new = r_old + (k-1) * j_old. Then, calculate the new value of j as j_new = j_old * s. The use of the old distance values is necessary because the new nucleus spans the cells from the previous layer.

#### Symbols and conventions

Each window reads k positions and moves s positions per step. The distance between adjacent output centers in the original input is j. These quantities may be measured in units from different layers.

### Checking a three-stage surface crack detector

The input represents a 15-pixel scanning line. For the first layer, k=3 and s=1; no filling is performed, resulting in 13 possible positions. At each position, 3 points are considered. For the second layer, k=3 and s=2; 6 possible positions are obtained. At each position, 5 points are considered, with adjacent centers spaced 2 units apart. The third layer has the same width of 3 pixels, with a step size of 1 pixel. Thus, 4 possible positions are obtained, and at each position, 9 points are considered.

Specifically, the third layer’s first position relies on positions 0, 1, and 2 in the second layer. These positions in turn rely on positions 0 to 6 in the first layer, and further back to positions 0 to 8 at the bottom layer. This kind of indexing mechanism can detect issues where the output size is correct, but the position alignment is incorrect.

#### Comparative records

| Layer | Output length | Receptive field | Jump |
| --- | --- | --- | --- |
| Input | 15 | 1 | 1 |
| Layer 1 | 13 | 3 | 1 |
| Layer 2 | 6 | 5 | 2 |
| Layer 3 | 4 | 9 | 2 |

### Move a narrow, bright strip around

When dealing with bright bands in one-dimensional difference filters, positive and negative edges may appear. The program moves these bright bands from position 1 to position 5, and compares the outputs of steps 1 and 2. There is no boundary filling involved; the filter uses the cross-correlation method commonly used in deep learning algorithms for its calculations.

```python
def edges(x, stride):
    return [x[i+1]-x[i]
            for i in range(0,len(x)-1,stride)]
for pos in range(1,6):
    x = [0]*7
    x[pos] = 1
    print(pos, edges(x,1), edges(x,2))
```

#### Running results

```text
1 [1, -1, 0, 0, 0, 0] [1, 0, 0]
2 [0, 1, -1, 0, 0, 0] [0, -1, 0]
3 [0, 0, 1, -1, 0, 0] [0, 1, 0]
4 [0, 0, 0, 1, -1, 0] [0, 0, -1]
5 [0, 0, 0, 0, 1, -1] [0, 0, 1]
```

Observe the sign of step 2: Narrow bright bands move only one input cell away, and the remaining parts may be shifted to the other edge. Smoothing before downsampling can reduce aliasing, but it may also weaken subtle cracks. Therefore, it’s necessary to evaluate the results based on the actual width of the defects.

> Change one condition: widen the input “highlight” to form two adjacent “1”s. First, draw the theoretical boundaries between the two regions. Then, compare how different phases are captured by a step size of 2.

### Verifying geometric conditions for target positioning

#### 1. If the length is 8, the nucleus width is 3, the step size is 2, and 1 additional element is added to both sides, what will be the total length of the output result?

The effective length is 10. The starting point of the window can be set to 0, 2, 4, or 6. This results in four possible outputs. Only one grid space is available for placing a complete window.

#### 2. Why do two width-3 convolutions with stride 1 see five consecutive positions?

The second layer reads three adjacent outputs from the first layer. These outputs are located at intervals of one cell apart within the three 3-length regions covered by the original image. By combining these outputs, a result with a length of 5 is obtained.

#### 3. The theoretical sensitivity range covers 9 points. Can we say that these 9 points are equally important for the outcome?

The theoretical scope only includes those inputs that could potentially have an impact. Actual weights, non-linearities, and image content determine the overall contribution of each input. Different positions can be obscured, allowing us to observe changes in the same output.

> When the camera resolution changes, the same real crack may occupy different numbers of pixels. It’s necessary to check the recall rate both in terms of physical dimensions and pixel size.

## 25 Contrastive learning and image-text retrieval

### Switching from class labels to pairing relationships

> When there is no fixed category table, how can one find a specific image in just one sentence?

A batch contains images and their captions. The image and text encoders each produce vectors. Divide the vectors by their lengths and their dot product becomes the cosine similarity. Training raises the probability of the correct pairing among candidates. For an image query, use the matching caption as a positive and the other captions in the batch as potential negatives. You can also go the other way and search for images with text.

The similarity is divided by the temperature τ, and then normalized using softmax. The negative log probability of the correct pairing is the comparative loss. This probability is specific to the current set of candidates. Adding a nearly identical candidate will reduce the positive probability, even if the original image-text remains unchanged. See the reference literature [3] for more details.

#### Symbols and conventions

A batch of N pairs of images and texts is used to generate an N×N similarity matrix. If each item has only one correct pairing, and these pairs are arranged in a certain order, then the positive examples will be located on the diagonal of the matrix.

### How does the similarity score of one row become a training signal?

The similarity between the blue bike image and the three described images is 1, 0.8, and 0 respectively. The first term is true. Let τ = 1; subtracting the maximum value from each score makes the calculations easier. The exponential weights are 1, approximately 0.819, and approximately 0.368. The probability of the true term is approximately 0.457.

After taking τ=0.1, the relative index weights become 1, approximately 0.135, and approximately 0.00005. The probability of the true item is approximately 0.881. If the label is incorrect or the first-ranked item is actually an incorrect item, the sharp distribution will instead increase the loss. This is why it’s difficult to detect negative examples and duplicate descriptions.

#### Comparative records

| Caption | Similarity | Relative weight at τ = 1 |
| --- | --- | --- |
| Blue bike | 1.0 | 1.000 |
| Blue motorcycle | 0.8 | 0.819 |
| Plate | 0.0 | 0.368 |

### Use the same sorting method to distinguish between correct and incorrect annotations

Below, the similarity and sorting are fixed. Each time, the first item is taken as positive, and the subsequent items are taken as negative. The output temperature values correspond to the losses associated with both annotations. Subtracting the maximum value does not change the probability ratio, and it also prevents exponential overflow.

```python
from math import exp, log
scores = [1,.8,0]
for t in [2,1,.5,.25,.1,.05]:
    v = [exp((s-max(scores))/t) for s in scores]
    p = [x/sum(v) for x in v]
    print(t, round(-log(p[0]),3),
          round(-log(p[1]),3))
```

#### Running results

```text
2 0.921 1.021
1 0.782 0.982
0.5 0.591 0.991
0.25 0.384 1.184
0.1 0.127 2.127
0.05 0.018 4.018
```

When both the incorrect first hit and the correct second hit show “a blue bike at the library entrance,” more than one pairing may be reasonable. Label multiple positives or remove duplicates to assess retrieval more fairly.

> Change one condition: replace the second similarity value with 1. At any temperature, the probabilities of having two positive terms are equal. Now, let’s observe the upper bound of the probability of having a single positive term as the temperature decreases.

### It’s important to ensure that the search results are tested fairly

#### 1. If two unit vectors are either identical or perpendicular to each other, what are their dot products?

If they are the same, the value is 1; if not, it is 0. The zero vector doesn’t have a well-defined direction, so avoiding division by zero is necessary during normalization processes.

#### 2. If there is one correct diagram for each question, and 72 out of 100 queries returned the correct diagram among the top three results, what is Recall@3?

In this set of questions, the proportion of correct answers is 72%. If multiple diagrams are related to each other, it’s important to determine whether the results are based on the correct answers or all relevant items.

#### 3. If the temperature is halved, and all vectors are fixed, what will happen to the order of the nearest neighbors?

When the temperature is positive, scaling remains unchanged. The probability, loss, and gradient during training will change, and the vectors may also move after continuing the training.

> When evaluating applications using image libraries, it’s important to note whether the descriptions include colors, actions, or quantities. The overall retrieval accuracy cannot alone indicate whether the model has learned to recognize these elements.

## 26 Tokenization and autoregressive count models

### Using counting to estimate conditional distributions

> Even if there are only a few lines of text, is it possible to create a model that can predict what will happen next?

A bigram language model assumes that the next token depends only on the previous token. Count adjacent pairs in the corpus. Divide a pair’s count by the number of times the first token has a successor. Start and end markers can be tokens too. The model is compact and interpretable, but forgets distant subjects and topics.

If a certain candidate doesn’t appear during subsequent training sessions, its probability will be set to zero. Additive smoothing involves assigning an additional “α” number of virtual counts to each candidate; the total number of counts increases by α times the size of the word list. As α increases, the distribution becomes more uniform, and the relative importance of existing evidence decreases.

#### Symbols and conventions

A dictionary represents a set of different tokens that can be selected. The count refers to the frequency of occurrence; a condition row represents a pair of words with the same prefix. Adding smoothing only changes the estimate, without increasing the actual corpus.

### Create a vocabulary table for three campus gates

Only consider the options after "go". The East Gate appears 3 times, the West Gate 1 time, and the South Gate 0 times. The size of the dictionary is 3. The maximum likelihood estimate is (0.75, 0.25, 0). If we apply a smoothing factor, the denominator becomes 7, and the probabilities for the three options are 4/7, 2/7, and 1/7.

Another example: “Go to the South Gate.” If we start with the word “Go”, then the probability of continuing this sequence changes from 0 to 1/7. If we also consider the probability of forming a complete sentence with a termination marker, we need to multiply this by P(termination|SouthGate). This requires counting based on another condition column; we cannot continue using the same denominator for “Go”.

#### Comparative records

| Token after “go” | Count | Probability with add-one smoothing |
| --- | --- | --- |
| East Gate | 3 | 4÷7 |
| West Gate | 1 | 2÷7 |
| South Gate | 0 | 1÷7 |

### The study shows that words that are not used at all account for a certain proportion of the total probability mass

It refers to the intensity of smoothing the output data, as well as the probabilities related to events occurring in the east, west, and south directions. When the number of training samples is very small, this approach allows for more uncertainty to be taken into account for unseen events. As a result, the estimates of already-observed events may change significantly.

```python
counts = [3,1,0]
for alpha in [0,.1,.25,.5,1,2,5]:
    total = sum(counts) + alpha*len(counts)
    p = [(n+alpha)/total for n in counts]
    print(alpha, *[round(v,3) for v in p])
```

#### Running results

```text
0 0.75 0.25 0.0
0.1 0.721 0.256 0.023
0.25 0.684 0.263 0.053
0.5 0.636 0.273 0.091
1 0.571 0.286 0.143
2 0.5 0.3 0.2
5 0.421 0.316 0.263
```

Re-run the process after changing the actual count of the East Gate to 30. The impact of identical virtual counts in the large data rows becomes less significant. This can explain why contexts that are rarely encountered rely particularly on smooth or shared representations.

> I’ve changed one condition: the fourth candidate, “North Gate”, has been added to the list of possible options. However, the original four training instances are still retained. I’ve also adjusted the length of the program’s vocabulary table. I’m observing that the probability of selecting South Gate has also decreased.

### What changes occur during the process of breaking down words into components?

#### 1. If “East Gate” is split into “East” and “Gate”, can the original counting method be continued?

It is necessary to re-count the pairs of adjacent words. The length of the sequence has changed, and both the word list and the denominator have also changed. What was originally a single step of generation may now require two steps.

#### 2. If one has never encountered the previous terms at all, how can a smooth distribution with well-defined properties be generated using the “plus-one” method?

The actual count for this condition row is zero. Each virtual count is 1, and the total sum represents the size of the vocabulary table. This results in a uniformly distributed distribution. It’s also possible to revert to the global word frequency model.

#### 3. The previous sentence says “Only Ximen can do it”. The user then says “Go”. Can the binary model utilize this information?

Given the final word “go,” the model always uses the same row of conditional probabilities. A long-context model can encode the opening conditions in the current representation. Test whether it uses them correctly.

> When migrating applications, spelling correction can start with a list of candidate words. However, if the corrected word differs from the original word in context, it’s necessary to use contextual information to improve the accuracy of the correction.

## 27 From masks to causal attention

### One row represents one query, and one column represents one candidate location

> During training, entire paragraphs of text are entered at once. How can we ensure that predictions do not reveal information from later sections of the text?

In single-head self-attention, the query vector at each position is multiplied by all keys, and the resulting scores form a matrix. Then, a softmax function is applied row by row, with the sum of weights within each row being 1. Finally, this result is multiplied by the value matrix. The causal mask requires that only columns with indices less than i are allowed in the i-th row; positions that are prohibited can be understood as negative infinity before normalization.

The causal relationship must be maintained at each level. If information from the earlier levels has been mixed into the first position, then clearing the upper triangle of the attention matrix cannot eliminate the information that has already been entered. The shifted training labels are equally important: use the output at position i to predict the position i+1.

#### Symbols and conventions

In the causal model, the representation of position i can include the i-th token. By shifting the prediction label to the left by one position, it is possible to use this representation to predict the next token that has not been seen yet.

### Draw a 3x3 information flow diagram

All the values in the visible positions are set to zero. The three values that are output are 2, 4, and 9. In the first line, only the first value is considered, so the output is 2. In the second line, both the first and second values are considered, so the output is 3. In the third line, all three values are considered equally, so the output is 5. The final output is therefore [2, 3, 5].

Without the mask, every row yields 5. Even the first row can indirectly see the third token. Applying softmax to all three scores and simply deleting the last two entries leaves just 2/3 in the first row. Apply the mask before normalization or renormalize after removing the entries.

#### Comparative records

| Position | Visible positions | Normalized weights |
| --- | --- | --- |
| 1 | 1 | 1 |
| 2 | 1, 2 | ½ each |
| 3 | 1, 2, 3 | ⅓ each |

### Just change the last word. Let’s check the early outputs

To isolate the effects of the mask, the experiment ensures that all matching scores are equal. Each row outputs the last input value, the causal output vector, as well as the output at the first position when bidirectional reading is allowed.

```python
for last in [-9,0,3,6,9,12]:
    vals = [2,4,last]
    causal = [sum(vals[:i+1])/(i+1)
              for i in range(len(vals))]
    first_full = sum(vals)/len(vals)
    print(last, [round(x,2) for x in causal],
          round(first_full,2))
```

#### Running results

```text
-9 [2.0, 3.0, -1.0] -1.0
0 [2.0, 3.0, 2.0] 2.0
3 [2.0, 3.0, 3.0] 3.0
6 [2.0, 3.0, 4.0] 4.0
9 [2.0, 3.0, 5.0] 5.0
12 [2.0, 3.0, 6.0] 6.0
```

Regardless of the final value, the first two results of the causal model remain unchanged. These are invariants that can be directly used for testing purposes. When performing similar checks on multi-layer models, the random mechanisms should be kept fixed.

> Change one of the conditions. Keep the third position unchanged, and modify the first value. Determine which of the three causal outputs is affected, using the “visible direction” parameter to explain the changes.

### Separate the concepts of mask, position, and padding

#### 1. How many valid cells are there in a causal attention matrix with a length of 4?

Each line can contain 1, 2, 3, or 4 tokens, for a total of 10 tokens. These lines can be calculated in parallel during training, as the input tokens are already provided.

#### 2. Why can the source sentence encoder of a translation system support bidirectional reading?

The source text for the entire sentence is usually already available before translation begins. The system is allowed to access this information during the translation process. However, the target words yet to be translated remain unknown in the process of generating the target sentence. Additionally, streaming translation requires restrictions on the length of the visible source text.

#### 3. Do the placeholders used in batch processing to fill in short sentences refer to the same concept as “future word masks”?

Fill in the invalid positions with masks, and isolate those positions that are still not visible due to causal masks. Both types of restrictions can be applied simultaneously within the same calculation.

> Migrating applications: Time series prediction also requires causal constraints. If the features obtained through bidirectional smoothing include future measurements, then even with masks used in the model, leakage still may occur.

## 28 The KV cache and inference memory

### Save the history of keys and their corresponding values

> Why do long conversations sometimes consume all the memory available, even when the parameters can accommodate more data?

When generating each word, the causal history positions remain unchanged due to the addition of new words. Each layer can cache their keys and values. New words generate their own queries, keys, and values. The historical keys are read to determine matches, and then the historical values are aggregated. This avoids re-calculating projections of old positions and representations from previous layers. Under standard full attention, the length of the historical data still increases with the context.

The number of cached scalars is approximately 2 × number of layers × batch size × sequence length × number of KV headers × number of dimensions per header. The first number 2 represents both the key and value, and multiplying this by the number of bytes per scalar gives the total memory required. Group-based queries allow multiple groups to share a small number of KV headers, thereby reducing the size of the cache.

#### Symbols and conventions

The number of KV tokens can be different from the number of query tokens. The length of the sequence should be included in both the input and generated token counts. Batches should be calculated based on independent sequences that remain in the same state at the same time.

### Please provide a breakdown of the memory usage for this conversation

Let’s assume there are 24 layers, with each request involving 4096 tokens. There are also 8 KV headers, each with 64 dimensions, and each dimension is 2 bytes in size. Adding one more token requires 2×24×8×64×2 = 49152 bytes, which is equivalent to 48 KiB. The total size of the entire structure is 192 MiB. If we handle four independent conversations of the same length at the same time, the total size would be approximately 768 MiB.

MiB equals 1024² bytes. This value does not include factors such as weight, runtime workspace space, pagination fragments, reserved space, or shared prefixes. To obtain an accurate estimate of the actual concurrent capacity, it’s necessary to measure the deployment environment firsthand.

#### Comparative records

| Context | One request | Four independent requests |
| --- | --- | --- |
| 1024 | 48 MiB | 192 MiB |
| 2048 | 96 MiB | 384 MiB |
| 4096 | 192 MiB | 768 MiB |

### Scanning context length and number of headers

When the output context length is 8 KV headers and 2 additional KV headers, the total memory usage in MiB is… Other assumptions remain unchanged. This experiment calculates theoretical storage requirements; hardware performance is not taken into consideration.

```python
def mib(tokens, heads):
    size = 2*24*tokens*heads*64*2
    return size/(1024**2)
for n in [128,512,1024,2048,4096,8192]:
    print(n, mib(n,8), mib(n,2))
```

#### Running results

```text
128 6.0 1.5
512 24.0 6.0
1024 48.0 12.0
2048 96.0 24.0
4096 192.0 48.0
8192 384.0 96.0
```

Reducing the number of heads significantly reduces memory consumption. Whether it’s possible to simply change the number of heads depends on the model architecture and training process. It’s not possible to remove any number of heads from a trained model, while assuming that the quality of the output remains unchanged.

> Change one condition: replace the 2-byte format with a 1-byte format. Only the theoretical footprint needs to be calculated. Also, list the data that still need to be collected for the quantitative scale and quality assessment.

### Separate the concepts of memory usage, throughput, and latency

#### 1. Under the above settings, how much cache space will be occupied by the newly generated 256 tokens?

Each token occupies 48 KiB, and the total memory used is 12,288 KiB, which is equivalent to 12 MiB. If the cache is allocated in advance, the memory usage displayed during runtime may not change proportionally with the number of tokens.

#### 2. Can the cache eliminate the waiting time required for the next word, given that it depends on the previous word?

Not possible. The cached state has already been optimized. The current selection must still be completed before the next position can be determined.

#### 3. Users feel that the first sentence is slow, and the subsequent words are also slow to be displayed. What should be recorded regarding these issues?

It records the time taken for the request to be sent to the first word, as well as the interval between each subsequent word and the total output length. The memory usage during pre-filling, queuing, and decoding processes for large inputs may be significant.

> When purchasing services for application migration, it’s necessary to separately estimate factors such as weight, cache capacity, and remaining resources for operation. Meeting the memory budget doesn’t necessarily ensure that the output speed per second will be sufficient.

## 29 Low-rank adaptation and parameter-efficient fine-tuning

### Limit the changes to weights to a manageable subspace

> How can a small set of trainable parameters be used to modify a large matrix?

The original computation for layer 1 is denoted as Wx. In LoRA adaptation, the original matrix is frozen, and an additional component B(Ax) is added to the system. In total, it becomes W+BA. If W has m rows and n columns, and A has dimensions r×n, while B has dimensions m×r, then the dimension r serves to limit the rank of the updated matrix. Here, the commonly used scaling factor is set to 1. For more information, refer to reference B.

The new parameter is r(n+m). It’s only worthwhile when r is relatively small. A smaller number of parameters can significantly reduce the cost of training gradients and optimizer states. However, calculating the forward propagation of the original model still incurs costs, and storing all activations can also be expensive.

#### Symbols and conventions

The rank of a matrix represents the number of independent output directions that it can generate. The outer product is the result of multiplying one column by one row; when r=1, BA represents an outer product.

### One direction change results in two outputs

Given input x = (2,1), the original W is the identity matrix. The matrix A is [1, -1], and one of the columns of B is [2,3]. First, we apply the operation Ax = 1 to obtain [2,3]. Finally, the output is [4,4].

The feasible region for BA is [[2, -2], [3, -3]]. Any changes made to the input values will occur along the line [2, 3]. The magnitude of the change depends on the difference between the first and second dimension. For example, when x = (5, 5), the output of the original branch is [5, 5], while the output of the new branch becomes zero. This simple example clearly shows which degrees of freedom are retained under the low-rank constraint.

#### Comparative records

| Input | Intermediate Ax | Output change |
| --- | --- | --- |
| (2,1) | 1 | (2,3) |
| (5,5) | 0 | (0,0) |
| (1,2) | －1 | (－2,－3) |

### Comparison of ranks and the number of trainable parameters

We have examined a 768×768 linear layer. The output rank, number of trainable parameters, and percentage of the matrix occupied by these parameters are listed. Whether to combine the inference weights or keep them as separate adapters is a matter of deployment choice.

```python
m = n = 768
for r in [1,4,8,16,64,256,384,512]:
    trainable = r*(m+n)
    frac = 100*trainable/(m*n)
    print(r, trainable, round(frac,2))
```

#### Running results

```text
1 1536 0.26
4 6144 1.04
8 12288 2.08
16 24576 4.17
64 98304 16.67
256 393216 66.67
384 589824 100.0
512 786432 133.33
```

When the rank reaches 384, the number of parameters becomes equal to that of the entire matrix. However, this does not necessarily mean that the decomposition process will result in a smaller size. The parameter ratios obtained from experiments also cannot be directly converted into task accuracy metrics.

> Change one condition: fix the input width at 768, and change the output width to 3072. Calculate the proportion of parameters that can be trained, then manually verify this using r(m+n) and mn.

### When it’s time to adjust the rank, and when it’s necessary to replace the data

#### 1. In this example, is it possible to increase the first dimension by a fixed value of B = [2,3], while keeping the second dimension unchanged?

All non-zero updates are parallel to [2,3], which means it’s not possible to achieve anything different. The only way to express new directions is by learning different values for B or increasing the number of available ranks.

#### 2. What happens if both A and B start at zero, using gradient descent training?

The local gradient of BA with respect to A contains B, and the local gradient of B with respect to A also contains A. Neither of them has an initial signal. Common initialization methods involve setting one term to a random value and the other to zero, so that the initial change is zero while still enabling learning.

#### 3. The opening hours of the access control system change daily. Do I need to keep adjusting them constantly to remember them?

Placing dynamic facts in a database that includes time-related information or using real-time tools makes it easier to update and verify these facts. Fine-tuning is particularly useful for training systems that require relatively stable methods of expression or task handling.

> When training tone adapters for different departments using the same base, it’s possible to share frozen parameters between them. However, updates to course information should be handled separately, with a clear source of information for tracking purposes.

## 30 Preference learning and DPO

### The training subjects are pairs of answers

> There are only relative advantages and disadvantages among the two answers provided. There is no standard answer. How should we learn models?

For the same problem, the annotators select the better and worse answers. The DPO compares the preference for this pair of answers between the current strategy and a fixed reference strategy. For each answer, calculate log(current probability/reference probability), and subtract the worse answer from the better one to obtain the difference d. The single-loss is ln(1 + exp(-βd), where β is a positive constant. See advanced literature C for more details.

The probability of an answer is usually obtained by multiplying the conditional probabilities of its tokens. In practice, the logarithms are added together. When multiple examples are used for training, parameters are shared among them, so new answers with similar patterns may also be influenced. The source of preferences and the conventions used for annotation determine the meaning of the learning signals.

#### Symbols and conventions

The reference strategy provides a relative scale. When the actual answer is very long, adding the log probabilities of each token together and then calculating the difference between the two models can avoid underflow when multiplying directly.

### Calculated based on the likelihood ratios of both sets of responses

The reference model assigns probabilities of 0.2 and 0.1 for the superior and inferior options, respectively. The current model assigns 0.3 and 0.1. The probability of choosing the superior option relative to the reference model increases by 1.5 times, while the probability of choosing the inferior option remains unchanged at 1 time. This corresponds to d = ln(1.5). If β = 1, the probability of choosing the superior option over the inferior one is 1.5/(1 + 1.5) = 0.6. The loss incurred is then -ln(0.6) ≈ 0.511.

If both items are magnified by the same factor, and d remains zero, the loss will still be ln(2). What is considered here is the probability of a pair of answers within the entire output space. The sum of these probabilities does not have to equal 1.

#### Comparative records

| Answer | Reference probability | Current probability | Ratio |
| --- | --- | --- | --- |
| Preferred | 0.2 | 0.3 | 1.5 |
| Dispreferred | 0.1 | 0.1 | 1.0 |

### Place all the relative changes on the same scale

Let the ratio be the relative increase of the advantageous items divided by the relative increase of the disadvantageous items. The program will output this ratio, as well as the loss when β=1 and the loss when β=2. First, predict how the two columns will intersect around 1.

```python
from math import log, log1p
for ratio in [.25,.5,.8,1,1.5,2,4]:
    losses = [log1p(ratio**(-b)) for b in [1,2]]
    print(ratio, *[round(v,4) for v in losses])
```

#### Running results

```text
0.25 1.6094 2.8332
0.5 1.0986 1.6094
0.8 0.8109 0.941
1 0.6931 0.6931
1.5 0.5108 0.3677
2 0.4055 0.2231
4 0.2231 0.0606
```

Observe how the loss decreases after the preference for more consistent data pairs is increased. Simply increasing the relative probability of such pairs does not guarantee greater reliability in unseen requests, especially when the annotators prefer answers that are lengthy or follow a fixed format.

> Change the condition to replace all ratios with their reciprocals. This is equivalent to swapping the direction of comparison; find the examples where the change in loss is the greatest under a high β value.

### Reading potential deviations from the labeled data

#### 1. If the reference model is exactly the same as the current model, what is the single pair of losses?

Both probability ratios are equal to 1, d = 0, and the loss is ln2, which is approximately 0.693. Even if the reference itself favors one particular item, the starting point of this relative change remains the same.

#### 2. If we swap the labels for better and worse, how will d change?

Switching the preferred and dispreferred items reverses the sign of d. Contradictory labels produce competing signals. Distinguish an ambiguous task from a genuine labeling error.

#### 3. What questions do the reward model, DPO, and fact verification mechanisms address respectively?

The reward model is used to score answers based on their performance; the DPO mechanism utilizes paired preferences to adjust strategies accordingly. Fact verification ensures that statements can be supported by evidence. Preference data can take into account factual aspects, but personal preferences regarding an answer cannot be considered as factual evidence.

> When designing the campus customer service preferences, it’s important to ensure that both responses revolve around the same request. The evaluations should differentiate between responses that are fact-based, those that provide complete references, and those that use friendly language.

## 31 Noise schedules in diffusion

### Jump to any noise level at once

> What determines the difficulty of a denoising exercise given to the model?

In common discrete diffusion constructions, each step retains a portion of the previous state and introduces independent standard Gaussian noise. The cumulative product of these retention factors is denoted by ᾱ. At any given time step, the sample z can be expressed as z = √ᾱ × x + √(1 – ᾱ) × ε, where ε represents a standard Gaussian random number. Training can thus be performed at any desired time step, without the need to generate all intermediate states step by step. See reference [2] for more details.

When both the data and noise variances are equal to 1, and they are independent of each other, the variance ratio between the two components is ᾱ/(1－ᾱ). This value represents the signal-to-noise ratio at that particular moment. The smaller the value of ᾱ, the more difficult it becomes for the noisy observations to reveal the original samples. The network also needs to know the time step in order to accurately assess the extent of noise present in the data.

#### Symbols and conventions

ᾱ is the cumulative signal retention coefficient. ε represents the noise that actually occurred during sampling, while e represents the network’s prediction of this noise. δ = e – ε represents the prediction error.

### How can a small error be magnified?

If z and ᾱ are known, the original value can be reconstructed using the predicted noise e: x_estimated = (z – √(1 – ᾱ)e) / √ᾱ. Let e = ε + δ. Substituting this into the equation gives: x_estimated – x = –√((1 – ᾱ)/ᾱ)δ. This coefficient is independent of the original value x, and can be used to measure the error amplification separately.

Taking ᾱ = 0.8 and δ = 0.1, the original value error is -0.05. When ᾱ is set to 0.2, the original value error becomes -0.2. The same noise prediction deviation results in a larger difference between the estimated values during periods of high noise levels. This explains why it’s important to pay attention to the training performance across different time periods.

#### Comparative records

| Signal retention | Signal-to-noise ratio | Error amplification |
| --- | --- | --- |
| 0.8 | 4 | 0.5 |
| 0.5 | 1 | 1 |
| 0.2 | 0.25 | 2 |

### Scanned seven noise levels

The program outputs include the retention coefficient, signal-to-noise ratio, and errors caused by fixed noise deviations from the original values. It’s important to compare the algebraic sensitivity levels, and it’s not possible to make direct conclusions about the quality of model generation based solely on these metrics.

```python
from math import sqrt
for a in [.99,.9,.8,.5,.2,.1,.01]:
    snr = a/(1-a)
    error = -.1*sqrt((1-a)/a)
    print(a, round(snr,3), round(error,3))
```

#### Running results

```text
0.99 99.0 -0.01
0.9 9.0 -0.033
0.8 4.0 -0.05
0.5 1.0 -0.1
0.2 0.25 -0.2
0.1 0.111 -0.3
0.01 0.01 -0.995
```

If the error value δ is replaced with a negative value, the direction of the error will be reversed, but the absolute value relationship remains unchanged. Real-time sampling typically updates the state using a multi-step process; the single-step estimates from the high-noise stages are not considered to be the final image.

> Change one condition: fix the training noise error to 0.01. Then, find the value of ᾱ that makes the absolute reconstruction error equal to 0.03. Using the formulas in the table, we can determine that 0.1 is the appropriate value for this purpose.

### Differentiate between training-related random variables and generation-related random variables

#### 1. Does the time step need to be fed to the trainer in the order from clean to noisy?

The above-mentioned closed-loop method allows for the direct generation of noisy samples at random time steps. The sampling time and loss weighting will determine which levels of noise receive more attention.

#### 2. If ᾱ = 1, what are the values of the noisy value and noise coefficient respectively?

z = x, and the noise factor is zero. In this case, the signal before us cannot reveal any information about the randomly selected ε. The endpoints need to be processed according to the parameters and sampling rules used.

#### 3. Can we determine the ability to “draw three cars as described” simply by looking at the pixel mean squared error?

It’s also necessary to assess the degree to which text conditions are met, such as quantities, attributes, and relationships. It’s important to consider diversity as well. The goals of continuous denoising and application acceptance are not entirely the same.

> When migrating applications, it’s necessary to consider both the quality of generated results and the computational cost involved. Reducing the number of steps will affect the approximation error; therefore, it’s not appropriate to compare algorithms solely based on their arithmetic complexity.

## 32 Bayesian diagnosis and dependent evidence

### Use the odds to gradually connect the pieces of evidence together

> Both sensors are showing red lights. What should the confidence level be multiplied by?

The probability p is related to the odds of p/(1−p). When a positive signal is observed, the posterior odds can be calculated by multiplying the likelihood ratio P(positive|failure)/P(positive|normal) by the prior odds. This process allows us to clearly see how the prior rarity of the event and the strength of the evidence interact with each other.

If the two observations are independent under both given fault conditions and normal conditions, then the ratios of these observations can be multiplied together continuously. If the second lamp simply duplicates the readings of the first lamp, then both measurements contain the same information. Multiplying them further would result in excessive confidence.

#### Symbols and conventions

The prior probability is p divided by (1 – p). The higher the positive likelihood ratio, the more strongly it supports the claim that there is a failure. The odds are not equivalent to probability; when converting back, it’s necessary to divide by 1 plus the odds.

### Two lights indicating the low probability of certain events

Suppose 1% of bikes are faulty, the sensor detects 90% of faults and the false alarm rate is 10%. Among 10,000 bikes, expect the light to come on for 90 faulty bikes and 990 healthy ones. Given a positive signal, the probability of a fault is 90/1080 = 1/12.

If the two lights are conditionally independent in each state, we expect both to light up on 81 faulty bikes and 99 healthy ones. The posterior is 81/180 = 45%. If the lights are exact copies, two lights give the same 1/12 as one. The independence assumption can change the decision.

#### Comparative records

| Event | Expected faulty bikes | Expected healthy bikes |
| --- | --- | --- |
| All bikes | 100 | 9900 |
| One warning light | 90 | 990 |
| Two independent warning lights | 81 | 99 |

### They are different in nature. What does the same signal indicate?

Vary the base fault rate across campuses. Each row gives the prior, the posterior after one warning light and the posterior after two conditionally independent lights. To simulate a duplicate signal, set the third column equal to the second.

```python
def posterior(prior, count):
    odds = prior/(1-prior) * 9**count
    return odds/(1+odds)
for p in [.001,.005,.01,.02,.05,.1,.25]:
    print(p, round(posterior(p,1),3),
          round(posterior(p,2),3))
```

#### Running results

```text
0.001 0.009 0.075
0.005 0.043 0.289
0.01 0.083 0.45
0.02 0.155 0.623
0.05 0.321 0.81
0.1 0.5 0.9
0.25 0.75 0.964
```

The posterior probability isn’t a fixed value written down in the device manual. If fault-related samples are deliberately added to the training data, it’s necessary to check the true base rate, as well as the detection rate and false positives rate of the device in the new environment.

> Change one condition: replace the single-light positive likelihood ratio with 1. Observe when the posterior probability equals the prior probability, and determine how much discrimination information this sensor provides.

### Prerequisites for checking probability inferences

#### 1. The detection rate is 90%. Can we simply state that there’s a 90% chance of the device failing when it is lit?

The former condition requires that the fault is already known. The latter condition requires that the illuminated status is also known, along with the basic failure rate and the false-positive rate. By reversing these conditions, we can ignore a large number of normal devices.

#### 2. How can we test the independence of variables under given conditions using actual data?

Compare the frequency at which both lights turn on simultaneously, with the product of those frequencies and the individual lighting frequencies for samples that are known to have faults or are known to be functioning properly. The number of samples and the conditions under which the experiments were conducted should also be recorded.

#### 3. If the light remains on after inspection, and there is little or no need for rechecking once the light turns off, how can we assess whether any inspections were missed?

It’s difficult to determine the nature of the faults hidden within the group of devices that experience power failure, simply based on the samples sent for analysis. It’s necessary to conduct representative sampling of these samples and record the probability of selecting each sample.

> When merging detection scores generated by the same original camera, it’s important to check for any errors in the correlation between the scores. Simply multiplying the scores might result in using the same image multiple times.

## 33 Retrieval ranking and end-to-end accuracy

### Break down the answer path into manageable components

> The assistant answered incorrectly. Did they fail to find the appropriate information, or did they misinterpret the information given?

Prepare a set of questions and identify the passages supporting each answer. With one designated passage per question, Hit@k records whether it appears in the top k results. Reciprocal rank is 1 divided by the rank, or zero for a missing result. Its average across questions is the mean reciprocal rank (MRR). Hit@k measures coverage. MRR also rewards putting the evidence near the top.

Then, create two more controls: one where the correct passage is directly provided to the generator, to test both reading and generation capabilities; and another where the actual search results are kept, to test the entire chain of reasoning. It’s also necessary to verify that the references indeed support the correct answer. Some systems may correctly predict the answer but provide incorrect supporting evidence. In such cases, both “correct answers” and “evidence supporting the answer” should be recorded separately.

#### Symbols and conventions

Hit@k determines whether each question is accurately targeted; MRR calculates the ranking of the first relevant item in the list. Both methods require defining what constitutes a valid piece of evidence.

### The ranking of the four questions

The rankings of the correct answers are as follows: 1, 2, 4, and none were found. Hit@2 = 2/4, Hit@4 = 3/4. MRR = (1 + 1/2 + 1/4 + 0) / 4 = 0.4375. If the evidence for the third question is moved from the 4th place to the 1st place, Hit@4 remains unchanged, but MRR increases to 0.625.

It is assumed that only when “evidence is retrieved and responses are faithful” can the task be considered successful. If the retrieval success rate is 0.8, and the fidelity rate under successful retrieval conditions is 0.9, then the overall success rate would be 0.72. This involves multiplying conditional probabilities; there is no requirement that both steps must be independent. If multiple valid evidence paths are allowed, then the definition of the successful event needs to be redefined.

#### Comparative records

| Question | Rank of correct passage | Reciprocal rank |
| --- | --- | --- |
| A | 1 | 1 |
| B | 2 | 0.5 |
| C | 4 | 0.25 |
| D | Missing | 0 |

### It’s only worth reading the first few items

Generate eight sets of evidence for each question with answers available. The value 0 indicates that no answer was retrieved. The output should include the number of correct answers, the total number of questions that were correctly answered, and the average reciprocal rank truncated to k. This experiment only evaluates the recall aspect; the impact of reading long contexts has not been simulated yet.

```python
ranks = [1,2,4,0,3,1,5,0]
for k in range(1,7):
    hits = [r for r in ranks if 0<r<=k]
    mrr = sum(1/r for r in hits)/len(ranks)
    print(k, len(hits), round(mrr,3))
```

#### Running results

```text
1 2 0.25
2 3 0.312
3 4 0.354
4 5 0.385
5 6 0.41
6 6 0.41
```

Increasing k cannot reduce the number of questions with a hit. But a longer context costs more computation and may introduce conflicting clauses. Vary k and measure both answer quality and latency before deployment.

> Change one condition: replace the first “0” that wasn’t found with “6”. Predict which values of k will change, and which columns remain unchanged. Then run the verification again.

### Create error records that can reproduce the issues

#### 1. What problems will occur if all three incorrect versions as well as the current version are marked as related? How will this affect the retrieval metrics?

Even if the expired terms are retrieved, it still counts as a hit, thereby masking any errors related to the validity of the dates. The golden standard should include details such as the campus, applicable dates, and any necessary exceptions.

#### 2. Forcing the provision of the correct segment results in almost all cases being acceptable. However, the original system still fails frequently. Where should we look next?

We checked for index coverage, query rewriting, recall, and reordering. We also ensured that the correct paragraphs weren’t lost during concatenation or truncation processes. This experiment shows that when sufficient information is provided, the generator can generally produce valid results.

#### 3. It’s impossible to answer the original question based on the provided information. How should it be scored then?

Evaluate unanswerable questions separately. Does the assistant acknowledge missing evidence? Also measure how often it wrongly refuses answerable questions. Accuracy on generated answers alone hides gaps in coverage.

> Migrate applications. Topics can be categorized based on time sensitivity, cross-doc functionality, and absence of answers. If only the ability to answer questions in a single segment is evaluated, the reliability of the system in handling conflicting information remains uncertain.

## 34 Reinforcement learning and Bellman updates

### Break the entire trajectory into parts—those that are present now, and those that will occur in the future

> How do rewards for delayed arrivals affect decisions made earlier?

State value refers to the expected discounted rewards that can be obtained based on a certain strategy. Action value, on the other hand, specifies the appropriate action to take in each step of the process. The Markov assumption assumes that the current state contains all the necessary information to predict the next state and determine the reward. If only the local environment is known, it may be necessary to consider historical data or estimate hidden states.

For a given transition model, Bellman’s optimization algorithm calculates the “immediate reward plus the discounted value of the next state” for each possible action. This value is then averaged over all possible actions, and the maximum value among them is chosen as the optimal action. This process of updating iteratively is known as value iteration. If we can only rely on empirical sampling, Q-learning involves constructing approximate targets based on single observations, and gradually updating these targets using step sizes that decrease over time.

#### Symbols and conventions

The value V(s) represents the score given to a particular state. The action value Q(s,a), on the other hand, represents the score obtained by combining the state with the first action taken. The termination reward should be counted only once.

### Two doors and a reward for completing the task on time

State A can be terminated immediately with a cost of 2 points, or it can be moved to State B by spending 1 point. State B can be terminated immediately with a cost of 6 points. The discount rate is set at 0.8. The return from moving from State A to State B, via State B, is -1 + 0.8×6 = 3.8. This is higher than the cost of immediate termination. After termination, the future value is zero.

If the initial values of each state are 0, and they are updated simultaneously, then in the first round, B becomes 6. A still chooses 2, as only the old value of B is considered in this round. In the second round, A becomes 3.8. This demonstrates how the information about the final state spreads forward based on the decision-making process.

#### Comparative records

| Round | Value of A | Value of B |
| --- | --- | --- |
| Initial | 0 | 0 |
| First | 2 | 6 |
| Second | 3.8 | 6 |

### Reported the end signal back along the corridor one by one

There are four non-terminating states, arranged from left to right. The rightmost state allows you to receive 8 points; other states allow you to stop directly and receive 0 points, or spend 1 point to move forward. The output includes the number of rounds and the values of each state from left to right after each synchronization update.

```python
v = [0.]*4
for step in range(6):
    print(step, [round(x,3) for x in v])
    old = v
    v = [max(0,-1+.8*old[i+1])
         for i in range(3)] + [8.]
```

#### Running results

```text
0 [0.0, 0.0, 0.0, 0.0]
1 [0, 0, 0, 8.0]
2 [0, 0, 5.4, 8.0]
3 [0, 3.32, 5.4, 8.0]
4 [1.656, 3.32, 5.4, 8.0]
5 [1.656, 3.32, 5.4, 8.0]
```

The first state will only begin to benefit from the complete path after the fourth round. If the program updates from the rightmost position directly, the propagation will be faster. To determine whether the implementation is correct, it’s necessary to decide whether the updates are synchronous or asynchronous.

> Change one condition: reduce the discount for the corridor from 0.8 to 0.3. Determine which states prefer to be paused, and ensure that the choices made are based on a comparison between immediate costs and long-term benefits.

### Check the discount and status options

#### 1. In both of these two problems, what is the advantage of taking a detour over immediately terminating the process under the discount condition?

The condition -1 + 6γ > 2 implies that γ > 0.5. When γ equals 0.5, both options are equally optimal. The choice is determined by a combination of the reward and discount rates.

#### 2. If B has a 50% chance of getting 6, and a 50% chance of getting 0, and if γ = 0.8 is chosen, then what should A choose?

The expected return of this detour is -1 + 0.8×3 = 1.4, which is less than the immediate reward of 2. Therefore, this scenario should be terminated immediately, as the goal is to maximize the expected return.

#### 3. If the same corridor can be used during the day and locked at night, what would happen if we only consider the location as a way to determine its state?

The same record state involves two different transfer rules, which may lead to incorrect decisions. If the time interval between events can be observed, it should be taken into consideration when determining the state of the record. Otherwise, historical data should be used to estimate the situation.

> In the design of rewards for migration applications, it’s important to reflect real goals. If only the number of deliveries is considered when determining rewards, while damage to products is ignored, then such strategies may result in high scores in the model, but poor performance in actual use.

## 35 A* search and heuristics

### Also consider the distance already covered and the estimated remaining distance

> How can we avoid taking unnecessary branches during the search process, while still ensuring that the found path is indeed the shortest one?

For a candidate node n, g(n) represents the known path cost from the starting point to that node. h(n) represents the estimated remaining cost to reach the target. The A* algorithm prioritizes nodes whose f = g(n) + h(n) is minimized. If h(n) never overestimates the actual remaining cost, then the node is considered admissible. If for every edge, the condition h(u) ≤ weight(of_edge) + h(v) is satisfied, then the node is considered consistent. In this case, we assume that the weights of edges are non-negative, and the heuristic value of the target is zero.

During graph search, the smallest distance to each node is retained. If a shorter path is found, it is updated in the priority queue. Entries that are no longer valid in the priority queue are skipped. Under a consistent heuristic function, the target can be determined by extracting the desired node from the queue. The algorithm only stops when it encounters the edge leading to the target for the first time. This may result in missing shorter paths in the future.

#### Symbols and conventions

g uses the actual edge weights, while h represents the remaining estimated weights. The unit of the heuristic function should be consistent with the edge weights. Adding minutes directly to meters doesn’t make much sense.

### Let’s calculate the total length of the two corridors on campus

There are directed edges: S→A with length 2, A→G with length 6, S→B with length 3, B→C with length 1, and C→G with length 2. Let h(A) = 6, h(B) = 3, h(C) = 2, h(G) = 0, h(S) = 6. After expanding S, A has f = 8, B has f = 6, so B is chosen first. Then C has f = 6, so C is chosen next. Finally, G is chosen, with a cost of 6.

If all values of h are zero, then the sorting is based on g. First, we expand A, and then select B. Although A generates a path with a cost of 8 to reach the target first, B and C in the queue will eventually improve that path. This is precisely the difference between “discovering the target” and “popping the target out of the queue”.

#### Comparative records

| Candidate | Cost so far g | Estimate h | Total f |
| --- | --- | --- | --- |
| A | 2 | 6 | 8 |
| B | 3 | 3 | 6 |
| C (via B) | 4 | 2 | 6 |
| G (via C) | 6 | 0 | 6 |

### Reading each node that emerges from the queue

The experiment uses an adjacency list to store edges. By setting all values of h to 0, the search order used in Dijkstra’s algorithm can be replicated. The output includes the nodes that have been processed, the distances traveled, and the priority levels of each node.

```python
from heapq import heappush, heappop
edges = {'S':[('A',2),('B',3)],'A':[('G',6)],
         'B':[('C',1)],'C':[('G',2)],'G':[]}
h = dict(S=6,A=6,B=3,C=2,G=0)
q, best = [(h['S'],0,'S')], {'S':0}
while q:
    f,g,u = heappop(q)
    if g != best[u]: continue
    print(u,g,f)
    if u == 'G': break
    for v,c in edges[u]:
        d = g+c
        if d < best.get(v,float('inf')):
            best[v] = d
            heappush(q,(d+h[v],d,v))
```

#### Running results

```text
S 0 6
B 3 6
C 4 6
G 6 6
```

There are only five nodes here, so they can be checked one by one. During the path recovery process, it’s necessary to record the predecessor of each node that contributed to the improvement in G. Then, we can walk back to the starting point along the path of those predecessors.

> Change one of the conditions: replace the side lengths from B to C with 5. Also, set all values of h to 0. Then, find the shortest path again. Explain which alternative route becomes better.

### Identify those changes that would undermine the guarantees provided in the agreement

#### 1. If we replace h(B) with any value equal to 100, what will be the result of running this program in this scenario?

Let’s start by expanding the situation. We aim to achieve a value of g = 8. Since f is less than 103, we first select G, resulting in 8. The actual shortest path that needs to be taken is 6.

#### 2. If all values of h are zero, can it still be accepted?

Under non-negative costs, 0 represents the lower bound of the remaining costs. Therefore, this solution is admissible and consistent. It usually requires fewer search steps to be implemented.

#### 3. Using the learning model to estimate the remaining time, the average error on the validation set is very low. Can this ensure that the shortest path is indeed found?

The average error should not always be higher than the actual values at each node. It’s necessary to retain a lower bound that can be proven, or use the learning estimates as a sort of auxiliary tool. Then, the quality of the approximate solution can be reported separately.

> When the map is fixed, the route can be determined through search. If road conditions change over time, it’s necessary to incorporate real-time edge weights and update times into the planning process.

## 36 Quantization, error and deployment costs

### Select the scale, then choose the nearest grid point

> After converting the floating-point numbers into integers, how much deviation will occur in each prediction?

Symmetric quantization allows us to express the real number w as an approximation of the form s×q, where s represents the positive scale factor, and q is an integer within a finite range. First, we calculate w/s and round the result to the nearest integer. Then, we clip the resulting value to the allowable range. This process is called quantization. Conversely, multiplying the result by s is called inverse quantization. In the example used in the demonstration, the integer values range from -3 to 3. The number of grid points is deliberately reduced to make it easier to observe the errors.

Increasing the value of s makes the lattice points more densely arranged, but this also narrows the range of real numbers that can be represented. On the other hand, decreasing the value of s reduces the number of large values that are truncated, but this in turn decreases the resolution for low-weight elements. It’s possible to use a scale based on the entire tensor, or for each channel/set of elements. However, doing so requires additional storage and processing resources.

#### Symbols and conventions

s is the conversion coefficient between quantization and the original unit of measurement. Quantized integers themselves cannot represent the original weights; therefore, it’s necessary to know the corresponding scale and zero-point convention.

### How does a pair of weights affect the dot product?

The weights are [0.26, 1.4] and the input is [2, 1]. The exact dot product is 1.92. With s = 0.25, the first weight gives q = 1 and the second rounds out of range, so we clip it to 3. Dequantizing gives [0.25, 0.75]. The dot product is 1.25 and the error is −0.67.

With s = 0.5 we get q = [1, 3]. Dequantizing gives [0.5, 1.5], an output of 2.5 and an error of +0.58. Without clipping, each rounding error is at most s/2. With clipping, that simple bound no longer holds.

#### Comparative records

| Scale | Quantized integers | Dequantized weights | Output |
| --- | --- | --- | --- |
| 0.25 | (1,3) | (0.25,0.75) | 1.25 |
| 0.5 | (1,3) | (0.5,1.5) | 2.5 |

### Finding the deviation of outputs for the same input

Output scale factor, two quantized integers, and the dot product after quantization. The program uses Python’s `round` function to round to the nearest even number when the midpoint is reached. It’s important to record the rounding rules during the implementation process.

```python
w, x = [.26,1.4], [2,1]
for s in [.1,.2,.25,.35,.4,.5,.7]:
    q = [max(-3,min(3,round(v/s))) for v in w]
    y = sum(s*n*a for n,a in zip(q,x))
    print(s, q, round(y,3), round(y-1.92,3))
```

#### Running results

```text
0.1 [3, 3] 0.9 -1.02
0.2 [1, 3] 1.0 -0.92
0.25 [1, 3] 1.25 -0.67
0.35 [1, 3] 1.75 -0.17
0.4 [1, 3] 2.0 0.08
0.5 [1, 3] 2.5 0.58
0.7 [0, 2] 1.4 -0.52
```

In some cases, the dot product can approach an accurate value when the errors from both sources cancel out. It’s important to use representative data during calibration, and to re-evaluate the performance and latency of the output on various inputs and tasks.

> Change one condition. Keep the weights fixed, change the input to [−2, 1] and recompute the exact result. Compare several scales. Do errors that previously canceled now add up?

### From estimating the bit width to completing deployment and acceptance procedures

#### 1. If the number of weights increases from 16 bits per unit to 4 bits per unit, what will be the total amount of pure weight data?

The size falls from 2,000,000 to 500,000 bytes, one quarter of the original. Group scales, zero points, alignment and other tensors still take space.

#### 2. If only the second dimension has non-zero, and very large values, which weight should be prioritized in the quantization process?

The output error is the product of the input component and the weight error in that dimension. It’s important to consider both the magnitude and distribution of activations. Just looking at the average weight error alone isn’t sufficient.

#### 3. Why might shrinking the model file to a quarter of its size fail to make responses four times faster?

Time also goes into cache reads, activation computations, unpacking, scheduling and sequential generation. Record time to first token and steady-state throughput on the target hardware.

> Migrating applications means that for edge devices, parameters such as accuracy, peak memory usage, energy consumption, and the number of samples processed per second can be recorded on a single acceptance form. Consistent hardware and input requirements should also be applied across all cases.

## 37 Capstone: a campus assistant you can test

### Translate natural language requirements into data contracts

> From a user’s question to the final answer, how many possible mistakes can there be?

A student asks, “Can I return a bike at East Gate tonight?” First establish the campus, date and local time. The system needs rules and notices to check whether the station is open, plus live data to check for free docks. Historical averages can help forecast demand but can’t tell us what’s available now.

Store each fact in structured fields such as station ID, validity interval, last inventory update, free docks and source. For this exercise, an active maintenance notice takes priority. If the inventory is more than five minutes old, request a refresh. Only recommend a station if it’s open and has a free dock. The five-minute limit is a parameter chosen for this exercise.

#### Symbols and conventions

The “effective time” clause specifies when certain conditions apply. The “collection time” indicates the moment in which inventory changes were observed. The “query time” indicates the moment at which users ask questions. These three timestamps serve different purposes in determining when certain events occur.

### Following a failure through the logs

At 20:00 the system retrieves a handbook saying East Gate normally stays open until 22:00 and a notice suspending service today from 19:30 to 21:00. There were four free docks at 19:59. First match the station and the notice’s effective hours. Explain the closure and offer to check nearby stations.

If the assistant says “Four docks are available,” line up the two retrieved passages, inventory timestamp and decision trace. A notice retrieved but left out of the prompt points to context assembly. A notice present but ignored points to rule execution or generation. The two failures need different fixes and regression tests.

#### Comparative records

| Condition | Response | Evidence |
| --- | --- | --- |
| Under maintenance | Temporarily closed | Current notice |
| Stale availability data | Refresh required | Inventory timestamp |
| Open with no free docks | Full | Current availability |
| Open with free docks | Returns accepted | Current availability |

### Repeatable acceptance tests for the decision function

The interface uses four status strings. The station is unavailable when closed, stale data calls for refresh, no free docks means full and a free dock at an operating station means open. Each test row records the closure flag, age in minutes, free docks and expected result. Verify rule priority before asking the language model to phrase the response.

```python
def decide(closed, age, free):
    if closed: return 'closed'
    if age > 5: return 'refresh'
    if free == 0: return 'full'
    return 'open'
cases = [(True,1,4,'closed'),(False,6,4,'refresh'),
         (False,5,0,'full'),(False,5,4,'open'),
         (True,8,3,'closed'),(False,0,1,'open')]
for closed,age,free,want in cases:
    got = decide(closed,age,free)
    print(closed,age,free,got)
    assert got == want
```

#### Running results

```text
True 1 4 closed
False 6 4 refresh
False 5 0 full
False 5 4 open
True 8 3 closed
False 0 1 open
```

This experiment only accepts valid non-negative integers and boolean values that have been verified to be correct. When applying this approach to real-world scenarios, it’s important to check for missing fields, negative inventory values, incorrect time zones, and future timestamps before making decisions. Any exceptions should be recorded for further investigation.

> Change the condition so that missing inventory items are marked as “unknown”. Also, add an assertion to indicate this status. What happens if we mistakenly write “0” for unknown items? This will influence the user’s actions accordingly.

### Independent Design Questions and Scoring Guidelines

#### 1. On-site evaluation: The new version correctly answered 95 out of 100 questions from the previous version. How can we determine whether it can be deployed to another campus?

Sample the test set based on the opening and closing stations of the new campus, the freshness of inventory items, as well as any conditions that may cause conflicts or inconsistencies. Evaluate parameters such as the number of correct stations, the accuracy of notifications, the fidelity of statements, and the actual recovery rate. Also, provide information regarding the sample size and the time range within which the samples were collected.

#### 2. Failure drills. The inventory interface times out, but the old cache still shows three empty positions. How should we respond and track this issue?

It displays the last query time and indicates that the current remaining quantities need to be confirmed. Sites that can be queried again are also listed. The logging tool returns information about the status of items and their cache ages. Replay tests ensure that expired items are not reported as valid.

#### 3. Independent delivery. How can we get students to review your implementation in just ten minutes?

Please submit a flowchart, a document containing relevant time information, executable assertions for each of the six types of inputs mentioned above, as well as a boundary problem designed by you. The scoring will be based on four factors: evidence selection, correctness of rules, handling of unknown situations, and reproducibility of results. Each of these factors will account for one-fourth of the total score.

> Migrating applications: The same structure can be transferred to scheduled hospital devices or laboratory instruments. First, check the eligibility requirements and operational rules. Then, find available resources in real time, and record the results accordingly.

## Answers · From Data and Learning to Generation

### 1–4 Modeling and Updates
1. Availability at 7:45 does not yet exist when you predict at 7:00. Using it as a training feature leaks future information. Use the reading already recorded at 7:00. Predicting the final fifteen minutes at 7:45 would be a different task.
2. There are 10 × 4 × 4 = 160 values. Flattening in a fixed order preserves the pixels, and knowing the shape lets us restore the images. A standard fully connected model has no built-in knowledge of row breaks or vertical neighbors.
3. The new w is 2 − 0.6 × (−8) = 6.8. The prediction is 13.6 and the loss is 5.6²/2 = 15.68, higher than the initial 8. We stepped too far past the minimum at w = 4.
4. Two IDs one unit apart differ by 10,000 after scaling. Squared, this can dominate Euclidean distance. Drop identifiers and use meaningful features such as coordinates or traffic patterns.
### 5–7 Representation and evaluation
5. When ax is negative, both the ReLU output and the local slope are zero. The gradient that reaches a from this example along this path is therefore zero. Other paths or examples may still update the parameter.
6. Accuracy = 990/1000 = 99%. Recall = 0/10 = 0. No message was labeled spam, so precision has a zero denominator and is mathematically undefined. State the reporting convention you use.
7. The result is [0, −3, 0]. The edge stays in place and the directional response changes sign. With both positive and negative filters, later layers can distinguish light-to-dark from dark-to-light transitions.
### 8–11 How do texts and images get created?
8. The two-step joint probability is 0.8 × 0.5 = 0.4. It measures the probability of sampling this sequence given the context and model. Checking whether the statement is true requires factual labels or outside evidence.
9. The scores are equal. After softmax each weight is 0.5 and the output is 6. Masking the second item gives the first a weight of 1 and the output is 8.
10. We observed a different answer after changing the prompt. Start an independent session without that prompt or memory. Fix the model version and decoding settings, then compare responses to the same question. If sampling is enabled, repeat and compare the fraction correct.
11. The estimated clean value is 0.34/0.8 = 0.425. New initial noise changes the result. If the sampler also injects noise partway through, later draws add variation too.

## Answers · Testing Whether a System Works

### 12–15 Decisions, Evidence, and Applications
12. A terminal state yields no further rewards. The target is 10 and the new estimate is 2 + 0.5 × (10 − 2) = 6. Adding the next state’s value would count rewards after the task ended.
13. Check whether the current notice was indexed and retrieved. Did its text, date and campus reach the model intact? Did the answer select the right clause? If the new clause was missing, fix the data or retrieval. If it was present but the answer used the old one, inspect generation and evidence checks.
14. Of 1,000 days, 100 are rainy and the light comes on for 90 of them. It also comes on for 180 of 900 dry days. The probability of rain given the light is 90/(90 + 180) = 1/3. With the same signal, lowering the prior lowers the posterior.
15. Recommendation needs current hours, capacity or occupancy data. Sample the rooms it lists and check for real vacancies at the recommended time. Generation needs images and descriptions or other visual training signals. Blindly rate the new images for compliance with the requested seat count, lighting and layout.
### A way to complete a project
Flowchart: Ask questions → Extract relevant information about time and campus locations → Search for rules regarding return and drop-off locations, as well as operating hours → Find available parking spaces at candidate stations in real time → Filter and sort the results → Return the results, including station names, updated times, and relevant criteria. If any step lacks necessary information, the response should indicate this uncertainty.
Example. On November 18 at 20:05, East Gate has 4 free docks and South Gate has 0. Both are open. A possible reply is “East Gate had 4 free docks at 20:05. You can return your bike there.” Availability may change on the way. Now suppose the handbook lists a 22:00 closing time but today’s maintenance notice closes East Gate at 20:00. Exclude it and explain why, even if the inventory API shows free docks.
It is necessary to record the proportions of valid announcements that were rejected by each of the top three candidates, the proportion of claims that were supported by data, and the number of seconds between the data timestamp and the moment the response was given. Additionally, it’s important to assess the success rate of users who actually arrived and returned their bikes. This also takes into account factors such as walking time and the influence of other users on the process. In this way, we can not only evaluate individual components, but also assess the overall value of the service to people.
> Self-evaluation: Close the book, choose an application at random, and illustrate the four steps involved in input, representation, computation, and output. Identify what changes during training and what needs to be retrieved during reasoning. Create a failed example, then select evaluation metrics that can reveal its flaws. If you encounter any difficulties in completing one of these steps, return to the relevant section for assistance.

## Glossary · Key Terms

### Data and learning
Sample: A record that can be used for learning or evaluation purposes. Feature: Input attributes that can be used during prediction. Label: The target value in supervised learning. Baseline: A simple method used for comparison purposes. (Chapter 1)
Scalar: A number. Vector: A set of numbers arranged in a specific order. Matrix: Data arranged in rows and columns. Tensor: An array that can take values along multiple axes. Embedding: The process of mapping discrete objects into vectors that can be used in calculations. (Chapter 2)
Parameter: The amount that is adjusted during training from the data. Hyperparameter: Settings that control the model or training process. Loss: The cost of a single prediction. Gradient: The rate of change of the loss with respect to each parameter. Learning rate: The step size coefficient for each update. (Chapter 3)
Supervised learning: Learning mappings using samples with predefined targets. Unsupervised learning: Identifying structures from data without pre-defined targets. Self-supervised learning: Creating prediction targets from the data itself. (Chapters 1, 4, 8)
### Networking and Evaluation
Forward pass: Calculating the output step by step from the input. Backpropagation: Distributing the gradient in the reverse direction of the computational graph. Activation function: A transformation applied to the unit inputs, such as ReLU. Optimizer: An algorithm that updates parameters based on information like gradients. (Chapter 3, Chapter 5)
Generalization: The ability of the model to handle unseen samples. Overfitting: The phenomenon where the model fits too closely to the random patterns present in the training data. Precision: The proportion of correctly classified samples where the actual label is indeed positive. Recall: The proportion of true positive samples that are identified as such. Threshold: The value at which a score becomes a decision-making criterion. (Chapter 6)
Convolution: The operation of repeatedly applying a local filter at multiple positions. In deep learning libraries, cross-correlation is commonly used to implement this function. Encoder: Converts the input into an internal representation. Decoder: Generates the desired output from the internal representation. Modalities: Forms such as text, images, and sounds. (Chapter 7)
### Creation, evidence, and action
Token: The basic unit that the tokenizer processes when dealing with text. Attention: Information is weighted and aggregated based on the degree of match. Context window: The range of tokens that can be processed in one computation. Inference: The use of models to perform calculations on inputs. Sampling: Selecting a result based on probability. (Chapters 8-10)
**Latent space** holds compressed representations. **Diffusion** connects data and noise through multiple noise levels and learns to generate in reverse. A **policy** selects actions given a state. A **reward** is feedback from the environment on the outcome of an action. **Retrieval** finds candidates in existing material. A **posterior** is a probability updated in light of observed evidence. (Chapters 11–14)

## Further Reading · Questions for the Original Papers

When reading a paper for the first time, it’s advisable to start by looking at the model diagram. Try to explain in your own words what constitutes input, training objectives, and output. Then, compare these results with those of various baseline methods shown in the experimental tables. The examples mentioned below are representative of the technical approach outlined in this book. The manual calculations, campus-related stories, and experimental data all serve as illustrative examples used in the construction of this book’s teaching materials.
### Understanding a mechanism
[1] Vaswani et al., *Attention Is All You Need*, 2017. Read section 3 and match the queries, keys and values to the numbers in chapter 9. The original task was translation.
https://arxiv.org/abs/1706.03762
[2] Ho et al., *Denoising Diffusion Probabilistic Models*, 2020. Compare the two algorithms. Which noise term is known in training? Why does generation begin with random numbers?
https://arxiv.org/abs/2006.11239
[3] Radford et al., Learning Transferable Visual Models from Natural Language Supervision, 2021. Please refer to Figure 1, and try to identify which positions in the images correspond to actual pairings.
https://arxiv.org/abs/2103.00020
### Understanding combinations and applications
[4] Lewis et al., “Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks”, 2020. In Figure 1, external knowledge that can be retrieved is identified. Chapter 13’s campus case study utilizes a common engineering-based simplification process.
https://arxiv.org/abs/2005.11401
[5] DeepSeek-AI et al., *DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning*, 2025. Compare R1-Zero and R1. What roles do rewards and demonstrations play?
https://arxiv.org/abs/2501.12948
[6] Google DeepMind, *Genie 3: A new frontier for world models*, 2025. Look at how actions affect subsequent frames. How would you test visual continuity and simulation reliability separately?
https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/

## Advanced Reading · From Formulas to Papers

A. Kingma and Ba, *Adam: A Method for Stochastic Optimization*. Read Algorithm 1 alongside chapter 20. Locate the first and second moments and the corrections for initialization bias.
https://arxiv.org/abs/1412.6980

B. Hu et al., *LoRA: Low-Rank Adaptation of Large Language Models*. Read the methods alongside chapter 29. Label the frozen weights and the matrices that receive gradients on the original diagram.
https://arxiv.org/abs/2106.09685

C. Rafailov et al., *Direct Preference Optimization*. With chapter 30 in mind, examine the pairwise preference loss. How does the reference policy enter the comparison between preferred and dispreferred answers?
https://arxiv.org/abs/2305.18290

D. Yao et al., *ReAct: Synergizing Reasoning and Acting in Language Models*. Refer to chapters 13 and 37. Identify the decision before a tool runs, the external observation and the next action.
https://arxiv.org/abs/2210.03629

### What should be taken along when reading a paper?

Choose one of the methods, and simplify the core principles into a single predictive formula. Specify the inputs, objectives, parameters that can be trained, and the baseline against which performance will be compared. Also, mention any conditions that were not covered in the literature reviews. All the numerical values and experiments described in the book are part of the teaching framework.

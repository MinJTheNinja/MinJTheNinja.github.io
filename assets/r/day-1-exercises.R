# =====================================================================
# DAY 1 EXERCISES: my answers (questions 1-3)
# =====================================================================
library(tidyverse)
library(AER)
data("CPS1985")
workers <- as_tibble(CPS1985)
 
# 1. Make a vector with the scores 70, 85, NA, 92, 60.
#    Get the average, ignoring the missing value.
scores <-c(70,85,NA,92,60)
mean(scores, na.rm =TRUE)
 
 
# 2. From that vector, keep only the scores of 80 or more.
#    Look closely at the result. Is there something you did not want?
print(scores[!is.na(scores) & scores >=80])
 
 
# 3. Write a function to_monthly(hourly, hours = 160) that turns an hourly
#    wage into a monthly wage. Use it on the whole wage column at once.
to_monthly<- function(hourly, hours=160){
  hourly *hours
}

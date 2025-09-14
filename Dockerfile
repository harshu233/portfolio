# Use official Nginx image
FROM nginx:alpine

# Remove default nginx web files
RUN rm -rf /usr/share/nginx/html/*

# Copy portfolio files to nginx html directory
COPY . /usr/share/nginx/html

# Expose port 80
EXPOSE 80

